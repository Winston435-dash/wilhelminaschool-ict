# Cyberlab — herbruikbare objectbibliotheek

An editable PowerPoint library exported from the completed Wilhelminaschool Scratch Cyberlab deck. The source presentation is preserved unchanged; `Cyberlab_Library.pptx` is an independent copy suitable for browsing/copying objects in PowerPoint. The 11-slide PowerPoint export contains editable shapes, text, images and speaker notes. The original source remains private on the author’s computer. The scene and object JSON files retain their native OmaShow-oriented format.


## In één oogopslag

Zie de bibliotheek als een bouwdoos:
- [assets/](assets/): de losse beeldbestanden, zoals een robot, achtergrond of schermafbeelding. Denk aan de **grondstoffen**.
- [objects/](objects/): bewerkbare groepen in JSON, bijvoorbeeld een leskaart met tekst, kader en vormen. Denk aan **bouwstenen**.
- [scenes/](scenes/): een volledige dialay-out in JSON met de plaatsing van meerdere objecten. Denk aan een **gebouwd lesbeeld**.
- [Cyberlab_Library.pptx](Cyberlab_Library.pptx): de kant-en-klare bewerkbare galerij; de eenvoudigste route voor een docent.
- [library.json](library.json): de catalogus met titels, ID's en verwijzingen naar de bestanden. De CLI leest deze index.

```mermaid
flowchart TD
  START["BIBLIOTHEEK<br/>README + AGENTS"]
  START --> VIS["Cyberlab_Library.pptx<br/>Open en kopieer dia's"]
  START --> CAT["library.json<br/>Catalogus voor zoeken"]
  CAT --> SC["scenes/<br/>11 volledige composities"]
  CAT --> OB["objects/<br/>51 componentbundels"]
  START --> AS["assets/<br/>Losse beeldbestanden"]
  CLI["cyberlab-library.py<br/>Zoeken en inspecteren"] --> CAT
  AS -. "Beelden beschikbaar" .-> VIS
  SC -. "Lay-outs als referentie" .-> VIS
  OB -. "Onderdelen als referentie" .-> VIS
  classDef root fill:#5b317f,stroke:#b88cff,color:#fff;
  classDef image fill:#103c51,stroke:#46dceb,color:#fff;
  classDef object fill:#492b64,stroke:#bd8cff,color:#fff;
  classDef output fill:#184f45,stroke:#72e8be,color:#fff;
  class START,CAT,CLI root;
  class AS image;
  class SC,OB object;
  class VIS output;
  click START href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/bibliotheek" "Open op GitHub"
  click VIS href "https://github.com/Winston435-dash/wilhelminaschool-ict/blob/main/bibliotheek/Cyberlab_Library.pptx" "Open op GitHub"
  click CAT href "https://github.com/Winston435-dash/wilhelminaschool-ict/blob/main/bibliotheek/library.json" "Open op GitHub"
  click SC href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/bibliotheek/scenes" "Open op GitHub"
  click OB href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/bibliotheek/objects" "Open op GitHub"
  click AS href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/bibliotheek/assets" "Open op GitHub"
  click CLI href "https://github.com/Winston435-dash/wilhelminaschool-ict/blob/main/bibliotheek/cyberlab-library.py" "Open op GitHub"
```

**Kleurenlegenda:** 🟣 paars = overzicht, catalogus en zoek-CLI; 🔵 cyaan = losse afbeeldingen; 🟪 violet = herbruikbare objecten en volledige scènes in JSON; 🟢 mintgroen = bewerkbare PowerPoint-galerij. De kleuren geven de rol van de bestanden aan, niet hun status.


De stippellijnen betekenen conceptueel hergebruik, **geen automatische import**. De JSON-bestanden wijzigen de presentatie niet vanzelf. Voor visueel kopiëren open je de PowerPoint-galerij; een agent kan de JSON en catalogus inspecteren als referentie.

## Contents

- `Cyberlab_Library.pptx` — editable 11-slide gallery/deck.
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

`add` accepts either a JSON array of OmaShow objects or `{"objects": [...]}` and strips `id` properties recursively before storing it. `show` prints the complete JSON definition. To use/edit complete compositions visually, open `Cyberlab_Library.pptx` in PowerPoint and copy the desired objects or slide into your deck; the JSON snapshots are portable reference/data bundles and do not by themselves alter a deck.

## Source and validation

Source: `Wilhelminaschool_ICT_Scratch_Animatie_Groep6-7_Cyber_Editable.pptx`. The original source deck was not modified. This PowerPoint export was checked for slide count and speaker-note parts. For the original visual layout, the lesson PDFs are also available. Fonts Inter and DejaVu Sans may need to be installed; other fonts may cause visual differences.
