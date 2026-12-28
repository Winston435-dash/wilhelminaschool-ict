"""Read-only, deterministic index of the repository's published archive data."""
from __future__ import annotations

import hashlib
import json
import re
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any, Literal
from urllib.parse import quote

Language = Literal["en", "nl"]
Kind = Literal["person", "organization", "collective", "initiative"]
BASE = "https://winston435-dash.github.io/wilhelminaschool-ict/"
ID = re.compile(r"^[a-z0-9][a-z0-9-]*$")
FOOTNOTE = re.compile(r"\[\^[^\]]+\]")

def normalize(value: str) -> str:
    """Case/accent insensitive matching, retaining letters and digits."""
    text = unicodedata.normalize("NFKD", value.casefold())
    return " ".join(re.findall(r"[^\W_]+", "".join(c for c in text if not unicodedata.combining(c))))

def flatten(value: Any) -> str:
    if isinstance(value, dict):
        return " ".join(flatten(v) for v in value.values())
    if isinstance(value, (list, tuple)):
        return " ".join(flatten(v) for v in value)
    return "" if value is None else str(value)

def local_url(path: str) -> str:
    # Only trusted local asset paths from manifests; never take paths from MCP callers.
    return BASE + quote(path, safe="/-._~")

def year_of(value: Any) -> int | None:
    match = re.match(r"^(\d{4})(?:-|$)", str(value))
    return int(match.group(1)) if match else None

class Archive:
    """Load fixed JSON files once. Never modify data or fetch any external URLs."""

    def __init__(self, repo_root: Path):
        self.root = repo_root.resolve()
        manifest_paths = [
            "kennisbank/person-index.json",
            "kennisbank/person-index.en.json",
            "kennisbank/organisaties/organisaties.json",
        ]
        data, self.fingerprints = [], {}
        for path in manifest_paths:
            raw = (self.root / path).read_bytes()
            self.fingerprints[path] = hashlib.sha256(raw).hexdigest()
            records = json.loads(raw)
            if not isinstance(records, list):
                raise ValueError(f"{path} must contain a list")
            data.append(self._index(records, path))
        self.atlas = {"nl": data[0], "en": data[1]}
        if self.atlas["nl"].keys() != self.atlas["en"].keys():
            raise ValueError("NL and EN person manifests differ in IDs")
        self.community = data[2]
        if self.atlas["nl"].keys() & self.community.keys():
            raise ValueError("Duplicate record IDs across collections")
        self.ids = self.atlas["nl"].keys() | self.community.keys()
        self.kinds = {i: "person" for i in self.atlas["nl"]}
        for i, record in self.community.items():
            kind = record["kind"]
            if kind not in ("person", "organization", "collective", "initiative"):
                raise ValueError(f"Unknown kind for {i}: {kind}")
            self.kinds[i] = kind
        self.documents: dict[str, tuple[str, set[str], set[str], set[str]]] = {}
        for i in sorted(self.ids):
            if i in self.community:
                p = self.community[i]
                tags = (p.get("topics"), p.get("groups"), p.get("region"), p.get("period"), p.get("year"), p.get("kind"), p.get("status"))
                body = (p.get("description"), p.get("significance"), [x["name"] for x in p.get("people", [])], [x["name"] for x in p.get("related", [])])
                name = p["name"]
            else:
                p, e = self.atlas["nl"][i], self.atlas["en"][i]
                name = p["name"]
                tags = tuple(x.get(k) for x in (p, e) for k in ("fields", "occupations", "works", "contribution_type", "wikidata", "birth", "death"))
                body = tuple(x.get("sections") for x in (p, e))
            normal_name = normalize(name)
            self.documents[i] = (normal_name, set(normal_name.split()), set(normalize(flatten(tags)).split()), set(normalize(flatten(body)).split()))
        self.incident: dict[str, list[dict]] = defaultdict(list)
        self._build_connections()

    @staticmethod
    def _index(rows, path):
        out = {}
        for p in rows:
            i = p.get("id")
            if not isinstance(i, str) or not ID.fullmatch(i) or i in out or not p.get("name"):
                raise ValueError(f"Invalid or duplicate record ID in {path}: {i!r}")
            out[i] = p
        return out

    def _build_connections(self):
        # The source record explicitly documents the role. Do not infer identity or
        # affiliations from names, mentions, community categories or photographs.
        for i, p in self.community.items():
            for relation_type, entries in (("person_role", p.get("people", [])), ("related_record", p.get("related", []))):
                for relation in entries:
                    target = (relation.get("record_id") or relation.get("id")) if relation_type == "person_role" else relation.get("id")
                    n = relation.get("source")
                    sources = p.get("sources", [])
                    if not isinstance(n, int) or not 1 <= n <= len(sources):
                        raise ValueError(f"Invalid relationship citation in {i}")
                    if target and target not in self.ids:
                        raise ValueError(f"Unknown relationship target {target} in {i}")
                    edge = {
                        "from_id": i, "to_id": target, "to_name": relation["name"],
                        "type": relation_type, "roles": relation["role"],
                        "source_record": i, "citation": {"id": f"s{n}", **sources[n-1]},
                    }
                    self.incident[i].append(edge)
                    if target and target != i:
                        self.incident[target].append(edge)

    def stats(self) -> dict:
        return {
            "total_records": len(self.ids),
            "collections": {"portrait_atlas": len(self.atlas["nl"]), "community_archive": len(self.community)},
            "kinds": dict(sorted(Counter(self.kinds.values()).items())),
            "community_regions": dict(sorted(Counter(p["region"] for p in self.community.values()).items())),
            "community_topics": sorted({t for p in self.community.values() for t in p.get("topics", [])}),
            "community_focus": sorted({g for p in self.community.values() for g in p.get("groups", [])}),
            "languages": ["en", "nl"],
            "manifest_sha256": self.fingerprints,
            "source_of_truth": BASE,
            "note": "Counts are archive records, not an exhaustive census. Community focus describes documented public work; it does not assert personal identity.",
        }

    def get(self, record_id: str, language: Language = "en") -> dict:
        # IDs are keys, not filenames. Unknown IDs never cause filesystem reads.
        if record_id not in self.ids:
            return {"found": False, "id": record_id, "message": "No such archive record; use search_people or find_organizations."}
        if record_id in self.community:
            p = self.community[record_id]
            prefix = "kennisbank/organisaties/"
            url = BASE + prefix + ("index.en.html" if language == "en" else "index.html") + "#" + record_id
            md = prefix + "records/" + record_id + (".en.md" if language == "en" else ".md")
            sources = [{"id": f"s{n}", **s} for n, s in enumerate(p.get("sources", []), 1)]
            return {
                "found": True, "id": record_id, "name": p["name"], "kind": p["kind"],
                "collection": "community_archive", "language": language,
                "region": p.get("region"), "documented_year": p.get("year"), "period": p.get("period"),
                "status": p.get("status"), "community_focus": p.get("groups", []), "topics": p.get("topics", []),
                "description": p["description"][language], "significance": p["significance"][language],
                "official_website": p.get("website"), "references": sources,
                "image": {"url": local_url(prefix + p["image"]), "type": p.get("image_type"), "alt": p.get("image_alt", {}).get(language), "reference": p.get("image_reference"), "credit": p.get("image_credit")},
                "source_checked": p.get("verified"), "profile_url": url, "markdown_url": local_url(md), "markdown_language": language,
                "people": [{**r, "role": r["role"][language], "citation_id": f"s{r['source']}"} for r in p.get("people", [])],
                "related": [{**r, "role": r["role"][language], "citation_id": f"s{r['source']}"} for r in p.get("related", [])],
                "classification_note": "Community focus is documented public work or organizational mission, not inferred personal identity.",
            }
        p = self.atlas[language][record_id]
        url = (BASE + "kennisbank/profile.en.html?id=" + record_id) if language == "en" else local_url("kennisbank/" + p["profile"])
        return {
            "found": True, "id": record_id, "name": p["name"], "kind": "person", "collection": "portrait_atlas",
            "language": language, "wikidata": p.get("wikidata"), "birth": p.get("birth"), "death": p.get("death"),
            "contribution_type": p.get("contribution_type"), "fields": p.get("fields", []), "occupations": p.get("occupations", []),
            "works": p.get("works", []), "sections": p.get("sections", []), "references": p.get("references", []),
            "image": {"url": local_url("kennisbank/" + p["portrait"]), "status": p.get("portrait_status")},
            "profile_url": url, "markdown_url": local_url("kennisbank/" + p["markdown"]), "markdown_language": "nl",
        }

    def _summary(self, i: str, language: Language, score: int) -> dict:
        p = self.get(i, language)
        content = p.get("description") or next((s.get("text", "") for s in p.get("sections", []) if s.get("text")), "")
        summary = FOOTNOTE.sub("", content).strip()
        if len(summary) > 280:
            summary = summary[:277].rstrip() + "…"
        return {
            "id": i, "name": p["name"], "kind": p["kind"], "collection": p["collection"],
            "fields_or_topics": p.get("fields") or p.get("topics", []),
            "contribution_type": p.get("contribution_type"), "region": p.get("region"),
            "birth_year": year_of(p.get("birth")), "documented_year": p.get("documented_year"),
            "summary": summary, "reference_count": len(p["references"]), "profile_url": p["profile_url"],
            "image_url": p["image"]["url"], "match_score": score,
        }

    def search(self, query="", *, language: Language="en", kinds: set[str] | None=None,
               region=None, topic=None, focus=None, collection=None,
               born_from=None, born_to=None, year_from=None, year_to=None,
               limit=15, offset=0) -> dict:
        if not 1 <= limit <= 50 or not 0 <= offset <= 100_000 or len(query) > 240:
            raise ValueError("Search bounds: query <= 240 chars, limit 1–50, offset 0–100000")
        if born_from is not None and born_to is not None and born_from > born_to:
            raise ValueError("born_from must not be after born_to")
        if year_from is not None and year_to is not None and year_from > year_to:
            raise ValueError("year_from must not be after year_to")
        tokens = normalize(query).split()
        phrase = " ".join(tokens)
        matches = []
        for i, (name, name_words, tags, body) in self.documents.items():
            community = self.community.get(i)
            if kinds and self.kinds[i] not in kinds:
                continue
            if collection and collection != ("community_archive" if community else "portrait_atlas"):
                continue
            if region and (not community or normalize(community["region"]) != normalize(region)):
                continue
            if focus and (not community or normalize(focus) not in [normalize(g) for g in community.get("groups", [])]):
                continue
            if topic:
                vals = community.get("topics", []) if community else self.atlas["nl"][i].get("fields", []) + self.atlas["en"][i].get("fields", [])
                if not any(normalize(topic) in normalize(t) for t in vals):
                    continue
            if born_from is not None or born_to is not None:
                birth = None if community else year_of(self.atlas["nl"][i].get("birth"))
                if birth is None or (born_from is not None and birth < born_from) or (born_to is not None and birth > born_to):
                    continue
            if year_from is not None or year_to is not None:
                year = community.get("year") if community else None
                if not isinstance(year, int) or (year_from is not None and year < year_from) or (year_to is not None and year > year_to):
                    continue
            # AND all normalized words; prioritize name and subject matches.
            score = 0
            for token in tokens:
                rank = 10 if token in name_words else 7 if len(token) >= 3 and any(w.startswith(token) for w in name_words) else 4 if token in tags else 1 if token in body else 0
                if rank == 0:
                    break
                score += rank
            else:
                if phrase:
                    score += 100 if phrase == name else 30 if phrase in name else 0
                matches.append((-score, name, i))
        matches.sort()
        rows = [self._summary(i, language, -score) for score, _, i in matches[offset:offset+limit]]
        return {"query": query, "total_matches": len(matches), "limit": limit, "offset": offset,
                "next_offset": offset + limit if offset + limit < len(matches) else None, "results": rows}

    def connections(self, record_id: str, language: Language = "en", limit: int = 30, offset: int = 0) -> dict:
        """One-hop explicitly sourced relations, including reverse links."""
        if record_id not in self.ids:
            return {"found": False, "id": record_id, "message": "No such archive record."}
        if not 1 <= limit <= 50 or not 0 <= offset <= 100_000:
            raise ValueError("limit 1–50, offset 0–100000")
        edges = self.incident.get(record_id, [])
        results = []
        for e in edges[offset:offset+limit]:
            direction = "outgoing" if e["from_id"] == record_id else "incoming"
            target_id = e["to_id"] if direction == "outgoing" else e["from_id"]
            target = self.get(target_id, language) if target_id else None
            results.append({
                "from_id": e["from_id"], "to_id": e["to_id"], "direction": direction,
                "relationship_type": e["type"], "documented_role": e["roles"][language],
                "connected_record": {k: target[k] for k in ("id", "name", "kind", "profile_url")} if target else {"id": None, "name": e["to_name"], "note": "Named in the published source; not linked to an archive ID."},
                "source_record": e["source_record"], "citation": e["citation"],
            })
        return {"found": True, "id": record_id, "total_links": len(edges), "offset": offset,
                "next_offset": offset + limit if offset + limit < len(edges) else None, "relations": results,
                "note": "Only explicit, source-linked public relations. Missing relations are not evidence of no relationship; reverse links may corroborate the same relationship."}
