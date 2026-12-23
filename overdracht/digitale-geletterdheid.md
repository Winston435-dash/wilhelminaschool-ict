# Digitale geletterdheid — technologie, openheid en gemeenschappen

![Digitale geletterdheid: niet alleen gebruiken, ook begrijpen](digitale-geletterdheid.png)

## Een doorlopende benadering, geen afzonderlijke les

Een belangrijk onderdeel van de ICT-lessen bestond uit informele gesprekken aan het begin van de les. De docent wilde leerlingen niet alleen leren hoe ze een programma gebruiken, maar ook wat er achter een digitale omgeving zit: wie de software ontwikkelt, welke keuzes gebruikers hebben, hoe samenwerking werkt en wat dat betekent voor veiligheid. Het gesprek sloot aan bij de dagelijkse leefwereld van kinderen, zoals computers, telefoons en games.

## 1. Wat is een besturingssysteem?

Een besturingssysteem (operating system, of OS) beheert de computer en vormt de schakel tussen de hardware, applicaties en de gebruiker. Zonder besturingssysteem is het voor de gebruiker veel moeilijker om bestanden, apparaten en programma's te gebruiken. Aan de hand van herkenbare ecosystemen bespraken we verschillen:

| Ecosysteem | Voorbeeld | Toelichting |
|---|---|---|
| Microsoft | Windows | Veelgebruikt besturingssysteem met een voornamelijk gesloten broncode, naast open componenten en projecten. |
| Apple | macOS en iOS | Besturingssystemen gekoppeld aan Apple-apparaten; er zijn zowel gesloten als open onderdelen. |
| Linux | Linux-distributies | De Linux-kernel is open source; verschillende gemeenschappen en organisaties maken systemen daaromheen. |

Dit zijn voorbeelden, geen uitputtende lijst. Android en ChromeOS gebruiken bijvoorbeeld ook de Linux-kernel; de apps, diensten en overige onderdelen kunnen uiteenlopende licenties hebben.

## 2. Open source en closed source

- **Open source**: de broncode is beschikbaar onder een licentie die onder meer het bestuderen, aanpassen en verspreiden toestaat. Zo kunnen anderen begrijpen hoe de software werkt en bijdragen aan verbeteringen.
- **Closed source**: de broncode is niet vrij beschikbaar; de maker bepaalt in welke mate anderen toegang hebben en de software kunnen aanpassen.

Open source is méér dan alleen zichtbare code. Het is ook een manier om samen kennis op te bouwen. De openheid geeft mensen de mogelijkheid om te leren, een fout aan te wijzen of iets toe te voegen. Open source is niet per definitie gratis of veilig: veiligheid hangt onder meer af van goed onderhoud, controles, updates en hoe mensen met de software omgaan. Gesloten software kan eveneens zorgvuldig beveiligd zijn.

## 3. Veiligheid en digitale zelfstandigheid

Door broncode te kunnen inspecteren, kunnen ontwikkelaars en onafhankelijke onderzoekers nagaan hoe een programma is opgebouwd en mogelijke beveiligingsproblemen ontdekken. Dat is een belangrijk voordeel van transparantie. Alleen kunnen kijken is echter geen bewijs dat een programma ook is gecontroleerd. Leerlingen hoeven geen code-audit uit te voeren: het doel is beseffen dat digitale systemen gemaakt worden door mensen en dat gebruikers bewuste keuzes kunnen maken.

## 4. GitHub en de gemeenschap eromheen

Met een herkenbare analogie uit **Minecraft** maakte de docent GitHub begrijpelijk. Je kunt in Minecraft een wereld maken, op een server samenwerken, taken verdelen en elkaar helpen. Softwareteams kunnen eveneens samen aan een project bouwen, werk verdelen en terugkijken wat er veranderd is. De vergelijking helpt kinderen het idee van gezamenlijk bouwen te begrijpen; GitHub is niet letterlijk een Minecraft-server.

GitHub is een platform voor het bewaren van bestanden, versiegeschiedenis en samenwerking. Openbare repositories kunnen inzicht geven in hoe een project is opgebouwd; GitHub ondersteunt ook privérepositories en niet elk publiek project is daadwerkelijk open source. **Discord** was een voorbeeld van een andere laag: de gemeenschap waarin mensen ideeën, vragen en kennis uitwisselen rond een game, applicatie of besturingssysteem. Discord zelf is een gesloten communicatiedienst, niet hetzelfde als een open-sourcelicentie. Het voorbeeld is uitsluitend bedoeld als gespreksonderwerp; leerlingen hoeven geen Discord-account te maken of aan een server deel te nemen. Houd leeftijdsgrenzen en schoolregels aan.

### Getoond project: Arnis — echte steden in Minecraft

[![GitHub × Arnis: demonstratie vanuit echte geodata](https://i.ytimg.com/vi/kyWeV-o1hDE/hqdefault.jpg)](https://www.youtube.com/watch?v=kyWeV-o1hDE)

[Arnis op GitHub (louis-e/arnis)](https://github.com/louis-e/arnis) is het open-sourceproject dat tijdens de lessen als concreet voorbeeld is getoond. Arnis gebruikt geodata van OpenStreetMap en hoogtegegevens om echte plaatsen als Minecraft-werelden op te bouwen. Denk aan herkenbare wijken, straten en gebouwen. Het maakt de relatie tussen open data, broncode, creativiteit en een gemeenschap van makers tastbaar. De repository heeft een Apache-2.0-licentie; de gebruikte kaartdata hebben hun eigen voorwaarden.

**Informele gespreksvragen:** wat levert een kaart aan gegevens; wat moet het programma zelf bedenken; wie kan fouten of verbeteringen voorstellen? Open de publieke repository en laat bijvoorbeeld documentatie of de lijst met bijdragen zien zonder te vragen dat leerlingen een account maken.

De video bovenaan is de officiële GitHub-demonstratie en een aanvullend overdrachtsmateriaal; er is niet vastgesteld dat deze specifieke video tijdens de oorspronkelijke lessen is afgespeeld. [Projectwebsite](https://arnismc.com/) · [OpenStreetMap](https://www.openstreetmap.org/).

```mermaid
flowchart TD
  A["Digitale leefwereld<br/>Minecraft, apps, computers"] --> B["Besturingssystemen<br/>Windows · macOS · Linux"]
  B --> C["Hoe is software opgebouwd?<br/>Open en closed source"]
  C --> D["Transparantie en veiligheid<br/>Inzien, controleren, verbeteren"]
  C --> E["Samenwerking<br/>GitHub: bestanden en versies"]
  E --> F["Gemeenschap<br/>Kennis en ervaringen delen"]
  D --> G["Digitale zelfstandigheid"]
  F --> G
  classDef theme fill:#492b64,stroke:#bd8cff,color:#fff;
  classDef tech fill:#103c51,stroke:#46dceb,color:#fff;
  classDef safe fill:#184f45,stroke:#72e8be,color:#fff;
  classDef community fill:#643751,stroke:#ff99bd,color:#fff;
  class A theme;
  class B,C tech;
  class D,G safe;
  class E,F community;
```

**Kleurenlegenda:** 🟪 violet = de digitale leefwereld; 🔵 cyaan = technologie en broncode; 🟢 mintgroen = veiligheid en digitale zelfstandigheid; 🩷 roze = samenwerken en gemeenschappen.


## Vrouwen in de computergeschiedenis

Het [portrettenoverzicht](vrouwen-computergeschiedenis.md) bevat dertien historische pioniers uit het artikel [Women and Computing](https://www.womenshistory.org/stories/articles/women-and-computing). Laat leerlingen ontdekken dat programmeren door mensen is ontwikkeld, en waarom niet alle bijdragen even zichtbaar zijn geworden. De pixel-artgalerij onderscheidt historisch onderbouwde portretten van beelden van werk waarvan geen portret is gevonden. Twee hedendaagse onderzoekers, Meredith Whittaker en Kate Crawford, verbinden deze geschiedenis met privacy en AI. [Docentverdieping](docentverdieping/) biedt een bredere leesroute, waaronder *Data Feminism*.

## Werkvorm voor de opvolgende docent (voorstel)

Gebruik desgewenst 5–10 minuten van het lesbegin voor één vraag, zonder de maakopdracht te verdringen:

- Wat gebeurt er als je op een app klikt? Wat regelt het besturingssysteem?
- Hoe verschilt software waarvan je het recept mag bestuderen van software waarvan het recept niet openbaar is?
- Als iedereen kan zien hoe iets gemaakt is, is het dan automatisch veilig? Wat zou je nog moeten controleren?
- Als jullie samen een Minecraft-wereld bouwen, hoe zorgen jullie dat het werk van anderen niet verloren gaat? Wat lijkt daarop bij een softwareproject?

Dit is een voortbouwende suggestie; de oorspronkelijke gesprekken waren informeel, niet een vast apart lesblok met voorgeschreven opdrachten.

## Handige primaire bronnen voor de docent

- [Open Source Initiative — de open-sourcedefinitie](https://opensource.org/osd)
- [Linux kernel — licentieregels](https://www.kernel.org/doc/html/latest/process/license-rules.html)
- [GitHub — repositories](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories)
- [Discord — minimumleeftijden](https://support.discord.com/hc/nl/articles/360040724612-Waarom-vraagt-Discord-naar-mijn-geboortedatum)
