# Cyberlab – Digitaal leerpakket

**[🌐 Open het digitale leerpakket](https://winston435-dash.github.io/wilhelminaschool-ict/)**

Een praktisch, herbruikbaar lespakket voor groep 6–8, ontwikkeld vanuit naschoolse ICT-lessen op de Wilhelminaschool in het najaar van 2026. Het pakket is ook bedoeld voor gebruik in andere onderwijsomgevingen. De kern: leerlingen maken zelf digitale werelden vanuit hun eigen belangstelling. De lessen gebruiken gratis tools en bestaande schoolapparatuur. De standaardduur voor een les is circa 60 minuten; pas de lengte aan de groep aan. De lesplannen zijn daarop afgestemd.

![Visuele samenvatting van de vijf stappen](overdracht/Wilhelminaschool-ICT-leerlijn.png)

## Start hier

**[MCP-server voor AI-assistenten](mcp-server/README.md)** — doorzoek de tweetalige portretatlas en gemeenschapsindex met bronverwijzingen, zonder de website te wijzigen.

**Snel naar:** [Mappenkaart](#mappenkaart--hoe-zit-het-pakket-in-elkaar) · [Lesmateriaal](#een-kijkje-in-het-lesmateriaal) · [Digitale geletterdheid](#doorlopende-lijn-digitale-geletterdheid) · [Werken met een AI-agent](#verder-bouwen-met-een-ai-agent)

### Mappenkaart — hoe zit het pakket in elkaar?

**[Open de interactieve mappenkaart](https://winston435-dash.github.io/wilhelminaschool-ict/#interactieve-mappenkaart)** — elk onderdeel opent de bijbehorende locatie op GitHub. De Mermaid-bron bevat ook de links; GitHub kan klikacties binnen ingesloten diagrammen beperken.

Dit is de volledige mappenstructuur. De kleuren helpen onderscheid te maken tussen lesmateriaal, bronnen en de overdracht. Iedere map heeft een eigen README met uitleg. In de tabel onder de kaart staan directe links naar de belangrijkste ingangen.

```mermaid
flowchart TD
  ROOT["Cyberlab<br/>Startpunt: README + AGENTS"]
  ROOT --> L["lessen/<br/>Lesplannen en lesbestanden"]
  ROOT --> R["bronnen/<br/>Tools en vervolgideeën"]
  ROOT --> O["overdracht/<br/>Docentstart en visuele samenvatting"]
  L --> L1["01-online-veiligheid/<br/>Afspraken, veiligheid, presentatie"]
  L --> L2["02-scratch-cyberlab/<br/>Beweging, tekst en geluid"]
  L --> L3["03-tekening-naar-sprite/<br/>Van eigen idee naar digitaal object"]
  L --> L4["04-eigen-digitale-werelden/<br/>Startproject en verdieping"]
  L --> L5["05-zelfstandig-werken/<br/>Inloggen, ZIP en Scratch"]
  L2 --> V["varianten/<br/>Alternatieve presentaties"]
  L2 --> I["illustraties/<br/>Losse lesbeelden"]
  L4 --> E["voorbeeld/<br/>Fictieve SB3-projecten en opdracht"]
  O --> G["galerij/<br/>Voorbeelden van lesdia's"]
  O --> D["docentverdieping/<br/>Data, AI &amp; samenleving"]
  classDef root fill:#5b317f,stroke:#b88cff,color:#fff;
  classDef lesson fill:#103c51,stroke:#46dceb,color:#fff;
  classDef resource fill:#184f45,stroke:#72e8be,color:#fff;
  classDef handover fill:#643751,stroke:#ff99bd,color:#fff;
  class ROOT root;
  class L,L1,L2,L3,L4,L5,V,I,E lesson;
  class R resource;
  class O,G,D handover;
  click ROOT href "https://github.com/Winston435-dash/wilhelminaschool-ict" "Open op GitHub"
  click L href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/lessen" "Open op GitHub"
  click L1 href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/lessen/01-online-veiligheid" "Open op GitHub"
  click L2 href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/lessen/02-scratch-cyberlab" "Open op GitHub"
  click L3 href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/lessen/03-tekening-naar-sprite" "Open op GitHub"
  click L4 href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/lessen/04-eigen-digitale-werelden" "Open op GitHub"
  click L5 href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/lessen/05-zelfstandig-werken" "Open op GitHub"
  click V href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/lessen/02-scratch-cyberlab/varianten" "Open op GitHub"
  click I href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/lessen/02-scratch-cyberlab/illustraties" "Open op GitHub"
  click E href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/lessen/04-eigen-digitale-werelden/voorbeeld" "Open op GitHub"
  click R href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/bronnen" "Open op GitHub"
  click O href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/overdracht" "Open op GitHub"
  click G href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/overdracht/galerij" "Open op GitHub"
  click D href "https://github.com/Winston435-dash/wilhelminaschool-ict/tree/main/overdracht/docentverdieping" "Open op GitHub"
```

**Kleurenlegenda**

| Kleur | Betekenis |
|---|---|
| 🟣 Paars (startpunt) | Hoofdmap en centrale instructies: README + AGENTS. |
| 🔵 Cyaan / blauwgroen | Lesmappen, presentaties, opdrachten en oefenmateriaal. |
| 🟢 Mintgroen | Bronnen, tools en vervolgideeën. |
| 🩷 Roze | Overdracht voor de docent en visuele voorbeelden. |


| Ik wil… | Ga naar |
|---|---|
| De lessen bekijken of aanpassen | [lessen/](lessen/) |
| Eén presentatie openen op een andere computer | [Les 1](lessen/01-online-veiligheid/), [Les 2](lessen/02-scratch-cyberlab/) of [Les 5](lessen/05-zelfstandig-werken/); open de PDF of bewerk de PowerPoint (.pptx). |
| Een Scratch-opdracht voordoen | [voorbeeld/](lessen/04-eigen-digitale-werelden/voorbeeld/) |
| Zelf nieuwe illustraties of kaarten maken | [illustraties/](lessen/02-scratch-cyberlab/illustraties/) |
| Een AI-agent verder laten bouwen | [AGENTS.md](AGENTS.md) en de AGENTS.md in de gekozen lesmap |
| De achtergrond en volgende stappen begrijpen | [overdracht/](overdracht/) en [bronnen/](bronnen/) |

**README.md** legt uit wat er in een map zit en hoe je het gebruikt. **AGENTS.md** is aanvullende werkinstructie voor een AI-assistent. Je hoeft geen code te kunnen lezen om de lessen en beelden te gebruiken.

### Direct naar de lessen en materialen

- [Overdracht voor de docent](overdracht/README.md): aanpak, werkvormen, aandachtspunten en een route voor het vervolg.
- [Les 1 — Online veiligheid](lessen/01-online-veiligheid/README.md): klasafspraken, online situaties en ideeën verzamelen.
- [Les 2 — Scratch Cyberlab](lessen/02-scratch-cyberlab/README.md): beweging, tekst, geluid en interactie.
- [Les 3 — Van tekening naar sprite](lessen/03-tekening-naar-sprite/README.md): eigen vormgeving omzetten in losse digitale objecten.
- [Les 4 — Eigen digitale werelden](lessen/04-eigen-digitale-werelden/README.md): startproject, testen en differentiatie.
- [Les 5 — Zelfstandig werken](lessen/05-zelfstandig-werken/README.md): inloggen, bestanden uitpakken, Scratch-projecten openen en opslaan.
- [Bronnen en vervolgideeën](bronnen/README.md).

Iedere lesmap bevat een docenthandleiding en agentinstructies. Sommige bevatten ook de **bewerkbare PowerPoint-presentatie en PDF**. De Scratch-les bevat extra PowerPoint-varianten en illustraties. Voor weergave zoals ontworpen zijn de PDF’s beschikbaar; de PowerPoint-export gebruikt Inter en DejaVu Sans. De datum van oorspronkelijk materiaal is de aanmaakdatum, niet noodzakelijk de datum waarop elke opdracht volledig is uitgevoerd.

## Een kijkje in het lesmateriaal

### Presentaties (PDF en PowerPoint)

De drie definitieve PDF-presentaties staan hieronder met een preview van hun eerste dia. Klik op de thumbnail om de volledige PDF te openen. In de lesmappen vind je daarnaast de bewerkbare PowerPoints.

| Online veiligheid | Scratch Cyberlab | Zelfstandig werken |
| :---: | :---: | :---: |
| [![Les 1 · Online veiligheid — open PDF](lessen/01-online-veiligheid/Wilhelminaschool_Intro_ICT_Groep6-8_Automatisch-thumbnail.png)](lessen/01-online-veiligheid/Wilhelminaschool_Intro_ICT_Groep6-8_Automatisch.pdf)<br>**Les 1 · Online veiligheid** · 4 dia’s | [![Les 2 · Scratch Cyberlab — open PDF](lessen/02-scratch-cyberlab/Wilhelminaschool_ICT_Scratch_Animatie_Groep6-7_Cyber_Editable-thumbnail.png)](lessen/02-scratch-cyberlab/Wilhelminaschool_ICT_Scratch_Animatie_Groep6-7_Cyber_Editable.pdf)<br>**Les 2 · Scratch Cyberlab** · 11 dia’s | [![Les 5 · Zelfstandig werken — open PDF](lessen/05-zelfstandig-werken/les-5-inloggen-en-zip-thumbnail.png)](lessen/05-zelfstandig-werken/les-5-inloggen-en-zip.pdf)<br>**Les 5 · Zelfstandig werken** · 6 dia’s |

### Video’s voor les 3 en 4

Klik op de originele thumbnail om de video op YouTube te openen. In het [lesportaal](https://winston435-dash.github.io/wilhelminaschool-ict/#videos) kun je de video’s ook direct afspelen.

| [Les 3 – Van tekening naar sprite](lessen/03-tekening-naar-sprite/) | [Les 4 – Eigen digitale werelden](lessen/04-eigen-digitale-werelden/) |
| :---: | :---: |
| [![Beginners Guide To Scratch](https://i.ytimg.com/vi/D-nW4jvzRr8/hqdefault.jpg)](https://www.youtube.com/watch?v=D-nW4jvzRr8)<br>**Beginners Guide To Scratch** · 15:38 · EN | [![Bestuurbare auto](https://i.ytimg.com/vi/kc5MlWUMqn4/hqdefault.jpg)](https://www.youtube.com/watch?v=kc5MlWUMqn4)<br>**Bestuurbare auto** · 10:29 · NL |
| [![Wilde dieren challenge](https://i.ytimg.com/vi/zhwT10JBnRk/hqdefault.jpg)](https://www.youtube.com/watch?v=zhwT10JBnRk)<br>**Wilde dieren** · 2:19 · NL | [![Doolhof](https://i.ytimg.com/vi/bHEvDrl7Qn0/hqdefault.jpg)](https://www.youtube.com/watch?v=bHEvDrl7Qn0)<br>**Doolhof** · 5:43 · NL |

### Zelf proberen: Scratch-project

[Open de voorbeeldmap](lessen/04-eigen-digitale-werelden/voorbeeld/): een fictief startproject (`START.sb3`), de uitgewerkte demo (`DEMO.sb3`) en een leerlingopdracht. Het is nieuw oefenmateriaal, niet een openbaar leerlingproject.

## Doorlopende lijn: digitale geletterdheid

Naast de maakopdrachten waren er aan het begin van de lessen informele gesprekken over **besturingssystemen** (Microsoft, Apple, Linux), **open en closed source**, transparantie en digitale veiligheid. Aan de hand van Minecraft legde de docent uit hoe mensen samen aan softwareprojecten kunnen bouwen op GitHub, en hoe gemeenschappen rond technologie kennis delen, bijvoorbeeld op Discord.

![Digitale geletterdheid in beeld: besturingssystemen, broncode, veiligheid en samenwerken](overdracht/digitale-geletterdheid.png)

[Lees de pedagogische benadering en het begrippenoverzicht](overdracht/digitale-geletterdheid.md). Dit is geen aparte zesde les: het is de verbindende context bij de bestaande maaklessen.

### Getoond voorbeeld: Arnis

[![Arnis maakt echte plaatsen in Minecraft](https://i.ytimg.com/vi/kyWeV-o1hDE/hqdefault.jpg)](https://www.youtube.com/watch?v=kyWeV-o1hDE)

[Arnis — de open-source repository](https://github.com/louis-e/arnis) zet kaart- en hoogtegegevens om naar Minecraft-werelden met echte straten, wijken en gebouwen. Een concreet voorbeeld van hoe samenwerken, open data en creativiteit samenkomen. De [uitgebreide uitleg](overdracht/digitale-geletterdheid.md) plaatst het project in de pedagogische context.


### Vrouwen in de computergeschiedenis

Wie heeft computers eigenlijk gemaakt? Ontdek vijftien pioniers, van menselijke rekenaars en programmeurs tot hedendaagse AI-onderzoekers. [Bekijk de interactieve pixel-artgalerij](https://winston435-dash.github.io/wilhelminaschool-ict/#vrouwen-computergeschiedenis) of [lees de korte Nederlandse portretten en bronnen](overdracht/vrouwen-computergeschiedenis.md).

[![Historische pixel-artportretten van de zes ENIAC-programmeurs](overdracht/galerij/eniac-pioniers.webp)](overdracht/vrouwen-computergeschiedenis.md)

De dertien historische pioniers volgen uit het artikel [Women and Computing — National Women's History Museum](https://www.womenshistory.org/stories/articles/women-and-computing). Bij twee pioniers zonder geverifieerd portret is hun werk afgebeeld in plaats van hun gezicht. Meredith Whittaker en Kate Crawford verbinden deze geschiedenis met privacy, open data en de maatschappelijke kant van AI. Voor de docent is er een [aparte verdieping](overdracht/docentverdieping/) over onder meer *Data Feminism*.

## Verder bouwen met een AI-agent

Stuur deze repositorylink naar je AI-assistent en gebruik bijvoorbeeld:

> Lees eerst README.md en AGENTS.md. Maak een volgende ICT-les voor groep 6–8, ongeveer 60 minuten, met gratis tools, een praktische maakopdracht, visuele uitleg, minimum/basis/extra en een concrete eindcheck. Bouw voort op de bestaande leerlijn. Maak een nieuwe lesmap en bewaar de bestaande lesmaterialen. Gebruik alleen fictieve voorbeelden, zonder leerlingnamen, foto's of accountgegevens.

De [AGENTS.md](AGENTS.md) geeft een agent de noodzakelijke context. De agent kan een lokaal kopie van deze repository gebruiken om een lesplan, presentatie of werkblad te maken. Om iets terug te schrijven aan deze repository zijn aparte GitHub-rechten nodig. Maak bij voorkeur een fork of werk lokaal; een link alleen geeft geen schrijfrechten.

## Privacy en gebruik

Dit **openbare** pakket bevat generieke docentmaterialen en fictieve oefenvoorbeelden. De persoonlijke Scratch-projecten, namen, foto's, tekeningen, schoolaccounts en leerlingdossiers zijn bewust weggelaten. Deel dergelijke gegevens uitsluitend via de daarvoor afgesproken schoolomgeving. Scratch, HackShield, Chrome Music Lab en andere genoemde diensten blijven eigendom van hun rechthebbenden. Deze repository stelt geen licentie op materiaal van derden vast.
