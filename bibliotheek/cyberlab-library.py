#!/usr/bin/env python3
"""Manage the editable Cyberlab OmaShow object library."""
from __future__ import annotations
import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
MANIFEST = ROOT / "library.json"


def load_manifest():
    return json.loads(MANIFEST.read_text(encoding="utf-8"))


def save_manifest(data):
    MANIFEST.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def slugify(value):
    slug = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    if not slug:
        raise ValueError("Name must contain letters or numbers")
    return slug


def strip_ids(value):
    if isinstance(value, dict):
        return {k: strip_ids(v) for k, v in value.items() if k != "id"}
    if isinstance(value, list):
        return [strip_ids(v) for v in value]
    return value


def cmd_list(args):
    manifest = load_manifest()
    groups = [("scenes", manifest["scenes"]), ("objects", manifest["objects"])]
    for kind, entries in groups:
        if args.kind not in ("all", kind):
            continue
        print(f"{kind.title()} ({len(entries)}):")
        for item in entries:
            if args.query and args.query.lower() not in (item["id"] + " " + item["title"] if kind == "scenes" else item["id"] + " " + item["name"]).lower():
                continue
            label = item.get("title", item.get("name", ""))
            print(f"  {item['id']:<38} {label} [{item['object_count']} objects]")


def cmd_show(args):
    manifest = load_manifest()
    entry = next((x for x in manifest["scenes"] + manifest["objects"] if x["id"] == args.id), None)
    if entry is None:
        raise ValueError(f"Unknown library entry: {args.id}")
    print((ROOT / entry["path"]).read_text(encoding="utf-8"), end="")


def cmd_add(args):
    manifest = load_manifest()
    slug = slugify(args.name)
    if any(x["id"] == slug for x in manifest["objects"] + manifest["scenes"]):
        raise ValueError(f"Entry already exists: {slug}")
    raw = json.loads(Path(args.from_file).read_text(encoding="utf-8"))
    objs = raw.get("objects") if isinstance(raw, dict) else raw
    if not isinstance(objs, list) or not objs:
        raise ValueError("Input must be a JSON array of OmaShow objects or an object with an 'objects' array")
    if any(not isinstance(o, dict) or o.get("type") not in ("rect", "text", "image", "chart", "table", "path", "media") for o in objs):
        raise ValueError("Every object must be an OmaShow object with a recognized type")
    entry = {"id": slug, "name": args.name, "category": args.category, "object_count": len(objs), "objects": strip_ids(objs)}
    target = ROOT / "objects" / f"{slug}.json"
    target.write_text(json.dumps(entry, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    manifest["objects"].append({"id": slug, "name": args.name, "category": args.category, "object_count": len(objs), "path": f"objects/{slug}.json"})
    save_manifest(manifest)
    print(f"Added {slug} ({len(objs)} objects) to {target.relative_to(ROOT)}")


def main():
    parser = argparse.ArgumentParser(description="Browse and extend the Cyberlab OmaShow library")
    subs = parser.add_subparsers(dest="command", required=True)
    listing = subs.add_parser("list", help="List scenes and reusable object groups")
    listing.add_argument("--kind", choices=("all", "scenes", "objects"), default="all")
    listing.add_argument("--query", help="Filter by ID or name")
    listing.set_defaults(func=cmd_list)
    show = subs.add_parser("show", help="Print an entry as JSON")
    show.add_argument("id")
    show.set_defaults(func=cmd_show)
    add = subs.add_parser("add", help="Add an ID-free object JSON bundle")
    add.add_argument("name")
    add.add_argument("--from", dest="from_file", required=True, help="JSON object array or {objects:[...]}")
    add.add_argument("--category", default="custom")
    add.set_defaults(func=cmd_add)
    args = parser.parse_args()
    try:
        args.func(args)
    except (OSError, json.JSONDecodeError, ValueError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
