# Kennisbank — mensen achter de digitale wereld

Een zelfstandige, brongebaseerde collectie naast de Cyberlab-portretatlas. Dit is de proefopzet: **3 van 607** bestaande portretkaarten. Geen bestaande atlasrecords worden overschreven.

[Open kennisbank op GitHub Pages](https://winston435-dash.github.io/wilhelminaschool-ict/kennisbank/)

## Proefprofielen
- [Ada Lovelace](personen/ada-lovelace.md) — Directe computerpionier
- [Joy Buolamwini](personen/joy-buolamwini.md) — Directe bijdrage aan AI en algoritmische rechtvaardigheid
- [Angela Davis](personen/angela-davis.md) — Theoretisch fundament · feminisme en antiracisme

## Structuur

- `personen/<id>.md`: het canonieke, zelfstandig leesbare Markdown-bestand, met YAML-frontmatter en genummerde/gelabelde bronvoetnoten.
- `personen/<id>.html`: leesbare GitHub Pages-weergave; dezelfde inhoud en voetnoten.
- `portretten/<id>.webp`: uitsnede van bestaand gecontroleerd atlasportret; werkillustraties als zodanig markeren.
- `index.html`: ingang met de profielkaarten. Later zoeken/filteren op metadata.
- `stijl.css`: visuele identiteit.
- `person-index.json`: machineleesbare index van gepubliceerde profielen en QIDs.

## Uitbreidingsregels

1. Eén stabiele lokale ID per persoon; Wikidata QID alleen bij geverifieerde match. Bevestig identiteit via beroep/project, niet alleen naam.
2. Selecteer relevante Wikidata-verklaringen, behoud jaarprecisie en laat ontbrekende waarden leeg. Vermijd onkritisch overnemen van foutieve claims, verouderde affiliaties of speculatieve relaties.
3. Schrijf een zelfstandige Nederlandse biografie: wie, concrete bijdrage, betekenis. Voor contextuele denkers onderscheid maken tussen direct digitaal werk en intellectueel fundament.
4. Gebruik inline Markdown-voetnoten bij inhoudelijke claims en vermeld oorspronkelijke publicaties, projecten, institutionele bronnen en waar relevant Data Feminism met boekpaginering. Het boek is een bron, niet het onderwerp van iedere bio.
5. Voeg concrete gedocumenteerde relaties toe (mede-auteurschap, samenwerking, projecten); gedeeld thema is geen bewijs dat personen elkaar kenden.
6. Behoud herkomst van de beeldreferentie; geen nieuw gezicht verzinnen.
7. Breid uit in batches van 50, controleer profielpagina's, zoekindex, beeldlinks en bronvoetnoten voordat een batch als gereed wordt aangemerkt.
