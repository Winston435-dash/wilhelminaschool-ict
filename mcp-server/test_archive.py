"""Tests against the actual public repository snapshots, not synthetic profiles."""
from pathlib import Path
from archive import Archive

a = Archive(Path(__file__).resolve().parent.parent)

def test_stats_and_manifest_integrity():
    stats = a.stats()
    assert stats["total_records"] == sum(stats["kinds"].values())
    assert stats["collections"]["portrait_atlas"] >= 607
    assert stats["collections"]["community_archive"] >= 384
    assert len(stats["manifest_sha256"]) == 3
    assert all(len(s) == 64 for s in stats["manifest_sha256"].values())

def test_ada_bilingual_citations():
    en, nl = a.get("ada-lovelace", "en"), a.get("ada-lovelace", "nl")
    assert en["wikidata"] == nl["wikidata"] == "Q7259"
    assert en["sections"][0]["heading"] == "Biography"
    assert nl["sections"][0]["heading"] == "Biografie"
    assert {s["url"] for s in en["references"]} == {s["url"] for s in nl["references"]}
    assert "profile.en.html?id=ada-lovelace" in en["profile_url"]

def test_people_search_and_fuzzy_accents():
    assert a.search("Ada Lovelace", kinds={"person"})["results"][0]["id"] == "ada-lovelace"
    assert a.search("MarieMe Jamme", kinds={"person"})["results"][0]["id"] == "marieme-jamme"
    results = a.search("Python", kinds={"person"}, limit=5)
    assert results["total_matches"] >= 20
    assert all(p["kind"] == "person" for p in results["results"])
    assert len(results["results"]) <= 5

def test_pagination_and_birth_range():
    p1 = a.search(kinds={"person"}, limit=3)
    p2 = a.search(kinds={"person"}, limit=3, offset=p1["next_offset"])
    assert not {p["id"] for p in p1["results"]} & {p["id"] for p in p2["results"]}
    r = a.search(kinds={"person"}, born_from=1800, born_to=1899, limit=50)
    assert any(p["id"] == "ada-lovelace" for p in r["results"])
    assert all(1800 <= p["birth_year"] <= 1899 for p in r["results"])

def test_organization_filters():
    result = a.search(kinds={"organization", "collective", "initiative"}, region="africa", focus="women", limit=50)
    assert result["total_matches"] > 10
    assert all(p["region"] == "africa" and p["kind"] != "person" for p in result["results"])
    r = a.search("RailsBridge", kinds={"organization", "collective", "initiative"})
    assert r["results"][0]["id"] == "railsbridge"
    assert a.get("railsbridge")["references"]

def test_explicit_cited_relationships():
    s = a.connections("sarah-allen")
    assert any(r["connected_record"]["id"] == "railsbridge" and r["citation"]["url"].startswith("https://") for r in s["relations"])
    inverse = a.connections("railsbridge", "nl")
    assert any(r["connected_record"]["id"] == "sarah-allen" for r in inverse["relations"])
    original = a.connections("anita-borg")
    assert any(r["connected_record"]["id"] == "anitab-systers" for r in original["relations"])

def test_unknown_ids_do_not_read_files():
    assert not a.get("../../README.md")["found"]
    assert not a.get("file:///etc/passwd")["found"]
    assert not a.connections("nonexistent")["found"]
    assert a.search("zzzz-not-in-archive-zzzz")["total_matches"] == 0

def test_search_bounds():
    import pytest
    for args in ({"limit": 9999}, {"offset": -1}, {"query": "x"*241}, {"born_from": 2000, "born_to": 1000}):
        with pytest.raises(ValueError):
            a.search(**args)

def test_all_records_and_relationship_sources():
    for record_id in a.ids:
        for language in ("nl", "en"):
            p = a.get(record_id, language)
            assert p["found"] and p["profile_url"].startswith("https://")
            assert isinstance(p["references"], list)
        for link in a.connections(record_id, limit=50)["relations"]:
            assert link["citation"]["url"]
