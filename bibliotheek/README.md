# Cyberlab reusable object library

An editable OmaShow library extracted from the completed Wilhelminaschool Scratch Cyberlab deck. The source presentation is preserved unchanged; `Cyberlab_Library.omashow` is an independent copy suitable for browsing/copying objects in OmaShow. All 11 original scenes remain editable, including their native shapes, paths, text and embedded images.

## Contents

- `Cyberlab_Library.omashow` — editable 11-slide gallery/deck.
- `scenes/` — slide-by-slide JSON snapshots with all object `id` fields removed and group references normalized.
- `objects/` — 51 editable grouped component bundles (repeated full-slide background/HUD groups are excluded).
- `assets/` — media assets referenced by the editable deck.
- `library.json` — searchable catalog.
- `cyberlab-library.py` — small CLI to list, inspect and add ID-free JSON object bundles.

## CLI

```sh
./cyberlab-library.py list
./cyberlab-library.py list --kind scenes
./cyberlab-library.py list --query movement
./cyberlab-library.py show 05-mission-movement
./cyberlab-library.py show 05-mission-movement-group-03
./cyberlab-library.py add "My Badge" --from badge.json --category badges
```

`add` accepts either a JSON array of OmaShow objects or `{"objects": [...]}` and strips `id` properties recursively before storing it. `show` prints the complete JSON definition. To use/edit complete compositions visually, open `Cyberlab_Library.omashow` in OmaShow and copy the desired objects or slide into your deck; the JSON snapshots are portable reference/data bundles and do not by themselves alter a deck.

## Source and validation

Source: `Wilhelminaschool_ICT_Scratch_Animatie_Groep6-7_Cyber_Editable.omashow`. The source deck was not modified. The library deck was validated with `omashow inspect` and the original gallery was reviewed. Local validation logs are not included in this public copy.
