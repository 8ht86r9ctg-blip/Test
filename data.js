/* ===== Schweden-Quest – Spieldaten ===== */

const QUEST_DATA = [
  {
    id: "documents",
    icon: "📄",
    title: "Dokumente & Papiere",
    badge: "doc_master",
    tasks: [
      { id: "d1", text: "Reisepass / Personalausweis gültig", note: "Schweden ist EU – Perso reicht", xp: 10 },
      { id: "d2", text: "Führerschein & Fahrzeugschein (Zulassung) einpacken", xp: 10 },
      { id: "d3", text: "Grüne Versicherungskarte / Auslandsschutz prüfen", xp: 10 },
      { id: "d4", text: "Europäische Krankenversicherungskarte (EHIC) dabei", xp: 10 },
      { id: "d5", text: "Camping-Buchungen / Stellplatz-Reservierungen ausdrucken", xp: 5 },
      { id: "d6", text: "ADAC / Schutzbrief & Pannenhilfe-Nummer notieren", xp: 5 },
    ],
  },
  {
    id: "vehicle",
    icon: "🔧",
    title: "Wohnmobil-Check",
    badge: "van_master",
    tasks: [
      { id: "v1", text: "Reifen prüfen (Profil, Druck, Reserverad)", xp: 10 },
      { id: "v2", text: "Öl, Kühlwasser & Scheibenwischwasser auffüllen", xp: 10 },
      { id: "v3", text: "Gasflaschen voll & TÜV der Gasanlage gültig", note: "Wichtig fürs Kochen & Heizen", xp: 10 },
      { id: "v4", text: "Frisch- und Abwassertank checken, Toilette spülen", xp: 10 },
      { id: "v5", text: "Warnwesten (für alle!) & Warndreieck an Bord", note: "In Skandinavien Pflicht", xp: 10 },
      { id: "v6", text: "Ersatzlampen, Verbandskasten & Feuerlöscher prüfen", xp: 5 },
      { id: "v7", text: "Stromkabel, CEE-Adapter & Landstrom-Verlängerung", xp: 5 },
    ],
  },
  {
    id: "packing",
    icon: "🎒",
    title: "Packen & Ausrüstung",
    badge: "packer",
    tasks: [
      { id: "p1", text: "Warme Kleidung & Regenjacke (Wetter wechselt schnell)", xp: 5 },
      { id: "p2", text: "Mückenschutz & Anti-Brumm", note: "Im Sommer Pflicht, v.a. in Lappland", xp: 10 },
      { id: "p3", text: "Schlafmaske gegen Mitternachtssonne", note: "Im Norden wird es nie dunkel", xp: 5 },
      { id: "p4", text: "Wanderschuhe & Outdoor-Ausrüstung", xp: 5 },
      { id: "p5", text: "Powerbank, Adapter & Navi/Offline-Karten laden", xp: 5 },
      { id: "p6", text: "Grundvorräte (Kaffee, Konserven) einkaufen", note: "Lebensmittel in SE teurer", xp: 5 },
      { id: "p7", text: "Bargeld? Eher nicht – Schweden ist fast bargeldlos", note: "Kreditkarte reicht überall", xp: 5 },
    ],
  },
  {
    id: "route",
    icon: "🗺️",
    title: "Route & Planung (Südschweden)",
    badge: "navigator",
    tasks: [
      { id: "r1", text: "Fähre Rostock–Trelleborg buchen", note: "Landet direkt in Skåne (Südschweden)", xp: 10 },
      { id: "r2", text: "Stellplatz-Apps installieren (Park4Night, iOverlander)", xp: 10 },
      { id: "r3", text: "Allemansrätten (Jedermannsrecht) verstanden", note: "Wildcampen-Regeln kennen!", xp: 15 },
      { id: "r4", text: "Route durch Skåne, Småland & entlang der Küste skizzieren", xp: 10 },
      { id: "r5", text: "Highlights notiert (Ystad, Öland, Glasriket, Göteborg)", xp: 5 },
      { id: "r6", text: "Ölandbrücke & Fähren zu Inseln (z.B. Ven) checken", xp: 5 },
    ],
  },
];

/* Südschweden-Highlights – tippe eine Karte an, um sie auf deine Reiseliste zu setzen */
const HIGHLIGHTS_DATA = [
  { id: "h1", region: "Skåne", name: "Ystad & Österlen", icon: "🏘️", desc: "Verträumte Altstadt (Wallander-Krimis), Fachwerk und die schönen Strände & Apfelhöfe von Österlen." },
  { id: "h2", region: "Skåne", name: "Ales Stenar", icon: "⛵", desc: "Beeindruckende Steinschiff-Setzung aus 59 Steinen hoch über dem Meer bei Kåseberga." },
  { id: "h3", region: "Skåne", name: "Malmö & Öresundbrücke", icon: "🌉", desc: "Moderne Hafenstadt mit Turning Torso – und der spektakulären Brücke nach Kopenhagen." },
  { id: "h4", region: "Skåne", name: "Kullaberg", icon: "🥾", desc: "Naturreservat mit Steilküste, Leuchtturm und Wanderwegen an der Nordwestspitze." },
  { id: "h5", region: "Småland", name: "Glasriket", icon: "🔮", desc: "Das 'Glasreich' mit traditionellen Glashütten (Kosta Boda, Orrefors) mitten in den Wäldern." },
  { id: "h6", region: "Småland", name: "Astrid Lindgrens Värld", icon: "🎠", desc: "Themenpark in Vimmerby rund um Pippi & Co. – ideal mit Kindern." },
  { id: "h7", region: "Småland", name: "Grönåsens Älgpark", icon: "🫎", desc: "Elchpark bei Kosta – die fast garantierte Chance, einen echten Elch zu sehen." },
  { id: "h8", region: "Öland", name: "Insel Öland", icon: "🌬️", desc: "Über die Ölandbrücke: Windmühlen, Borgholm-Schloss, lange Sandstrände & das weite Stora Alvaret." },
  { id: "h9", region: "Blekinge", name: "Karlskrona", icon: "⚓", desc: "UNESCO-Welterbe als barocke Marinestadt, umgeben von einem traumhaften Schärengarten." },
  { id: "h10", region: "Halland", name: "Varberg", icon: "🏖️", desc: "Festung am Meer, Badeleben und Kitesurf-Spots an der Westküste." },
  { id: "h11", region: "Kalmar", name: "Kalmar Schloss", icon: "🏰", desc: "Eines der besterhaltenen Renaissance-Schlösser Schwedens – direkt am Tor zu Öland." },
  { id: "h12", region: "Göteborg", name: "Göteborg & Schären", icon: "🦐", desc: "Lebendige Hafenstadt mit Liseberg, Fischmarkt 'Feskekôrka' und autofreiem Südschärengarten." },
  { id: "h13", region: "Seen", name: "Vättern & Gränna", icon: "🍬", desc: "Riesensee, das Polkagris-Zuckerstangen-Städtchen Gränna und die Insel Visingsö per Fähre." },
];

const QUIZ_DATA = [
  {
    q: "Was besagt das schwedische 'Allemansrätten' (Jedermannsrecht)?",
    options: [
      "Man darf in der freien Natur zelten und sich aufhalten – respektvoll und naturschonend",
      "Wildcampen ist überall in Schweden strikt verboten",
      "Nur Schweden dürfen in der Natur übernachten",
      "Man darf überall mit dem Wohnmobil frei stehen",
    ],
    correct: 0,
    explain: "Das Allemansrätten erlaubt das Betreten der Natur und das Zelten für 1–2 Nächte. ABER: Für Wohnmobile gilt es nur eingeschränkt – auf Straßen/Parkplätzen gelten normale Verkehrsregeln, nicht überall darf man stehen.",
  },
  {
    q: "Welche Promillegrenze gilt in Schweden beim Autofahren?",
    options: ["0,5 ‰", "0,2 ‰", "0,8 ‰", "0,0 ‰"],
    correct: 1,
    explain: "In Schweden gilt eine strenge Grenze von 0,2 Promille – deutlich niedriger als in Deutschland (0,5 ‰).",
  },
  {
    q: "Muss man in Schweden tagsüber mit Licht fahren?",
    options: [
      "Nein, nur bei schlechter Sicht",
      "Ja, Abblendlicht oder Tagfahrlicht ist immer Pflicht",
      "Nur im Winter",
      "Nur auf Autobahnen",
    ],
    correct: 1,
    explain: "In Schweden herrscht ganzjährig und ganztägig Lichtpflicht – Abblendlicht oder Tagfahrlicht muss immer an sein.",
  },
  {
    q: "Womit bezahlt man in Schweden am besten?",
    options: [
      "Nur mit Bargeld in Schwedischen Kronen",
      "Mit Euro überall",
      "Mit Kreditkarte / kontaktlos – Schweden ist nahezu bargeldlos",
      "Nur mit der App 'Swish'",
    ],
    correct: 2,
    explain: "Schweden ist eines der bargeldärmsten Länder der Welt. Kreditkarte oder kontaktloses Zahlen funktioniert fast überall – Bargeld braucht man kaum. Gezahlt wird in Schwedischen Kronen (SEK), nicht in Euro.",
  },
  {
    q: "Was sollte man im schwedischen Sommer unbedingt dabeihaben?",
    options: [
      "Schneeketten",
      "Mückenschutz",
      "Klimaanlage",
      "Eine Genehmigung zum Atmen",
    ],
    correct: 1,
    explain: "Besonders in der Nähe von Seen und im Norden (Lappland) gibt es im Sommer sehr viele Mücken. Mückenschutz ist Pflicht!",
  },
  {
    q: "Wie heißt die typische schwedische Zimtschnecke?",
    options: ["Köttbullar", "Kanelbulle", "Knäckebröd", "Smörgås"],
    correct: 1,
    explain: "Die 'Kanelbulle' (Zimtschnecke) gehört zur schwedischen 'Fika' (Kaffeepause) dazu. Köttbullar sind die Fleischbällchen.",
  },
  {
    q: "Welche Geschwindigkeit gilt innerorts in Schweden meist?",
    options: ["50 km/h", "30 oder 40 km/h", "60 km/h", "Es gibt kein Limit"],
    correct: 1,
    explain: "Innerorts gelten in Schweden oft 30 oder 40 km/h (statt der in DE üblichen 50). Achte auf die Schilder – die Limits sind häufig niedriger.",
  },
  {
    q: "In welcher südschwedischen Stadt spielen die Wallander-Krimis?",
    options: ["Malmö", "Ystad", "Kalmar", "Göteborg"],
    correct: 1,
    explain: "Die Kriminalromane von Henning Mankell spielen in Ystad in Skåne – einem charmanten Städtchen mit Fachwerk-Altstadt direkt am Meer.",
  },
  {
    q: "Was verbirgt sich hinter dem südschwedischen 'Glasriket'?",
    options: [
      "Ein Freizeitpark mit Achterbahnen",
      "Eine Region in Småland mit traditionellen Glashütten",
      "Ein gläsernes Einkaufszentrum in Malmö",
      "Ein See, der im Winter glasklar gefriert",
    ],
    correct: 1,
    explain: "Das 'Glasreich' in Småland ist berühmt für seine Glasbläsereien wie Kosta Boda und Orrefors – ein schönes Ausflugsziel zwischen den Wäldern.",
  },
  {
    q: "Wie erreicht man die südschwedische Insel Öland mit dem Wohnmobil?",
    options: [
      "Nur per Fähre",
      "Über die 6 km lange Ölandbrücke von Kalmar aus",
      "Über einen Tunnel",
      "Gar nicht – Öland ist gesperrt",
    ],
    correct: 1,
    explain: "Die Ölandbrücke verbindet Kalmar auf dem Festland mit der Insel Öland – mit rund 6 km eine der längsten Brücken Europas.",
  },
  {
    q: "Wo landet die Fähre von Rostock in Südschweden?",
    options: ["Göteborg", "Trelleborg", "Stockholm", "Helsingborg"],
    correct: 1,
    explain: "Die Fähre Rostock–Trelleborg bringt dich direkt nach Skåne – dem perfekten Startpunkt für eine Südschweden-Rundreise.",
  },
  {
    q: "Was ist beim Übernachten mit dem Wohnmobil zu beachten?",
    options: [
      "Man darf dank Allemansrätten überall frei stehen",
      "Eine Nacht zum Ausruhen ist oft ok, aber 'Campen' (Stühle, Markise) gilt als verboten ohne Erlaubnis",
      "Übernachten ist nur auf Campingplätzen erlaubt",
      "Man muss jede Nacht die Polizei informieren",
    ],
    correct: 1,
    explain: "Eine einzelne Nacht zum Ausruhen an erlaubten Plätzen ist meist toleriert. 'Aufschlagen' mit Stühlen/Markise/Grill gilt aber als Campen und braucht die Erlaubnis des Grundbesitzers oder einen Stellplatz.",
  },
];

const PHRASE_DATA = [
  { id: "ph1", de: "Hallo", sv: "Hej", pron: "[hej]" },
  { id: "ph2", de: "Danke", sv: "Tack", pron: "[tack]" },
  { id: "ph3", de: "Bitte / Gern geschehen", sv: "Varsågod", pron: "[wáár-scho-gud]" },
  { id: "ph4", de: "Ja / Nein", sv: "Ja / Nej", pron: "[ja / nej]" },
  { id: "ph5", de: "Entschuldigung", sv: "Ursäkta", pron: "[úr-schäk-ta]" },
  { id: "ph6", de: "Campingplatz", sv: "Campingplats", pron: "[kämping-plats]" },
  { id: "ph7", de: "Wo ist...?", sv: "Var är...?", pron: "[waar är]" },
  { id: "ph8", de: "Wasser", sv: "Vatten", pron: "[wátt-en]" },
  { id: "ph9", de: "Toilette", sv: "Toalett", pron: "[toa-lett]" },
  { id: "ph10", de: "Tankstelle", sv: "Bensinstation", pron: "[bensíin-statschon]" },
  { id: "ph11", de: "Wie viel kostet das?", sv: "Hur mycket kostar det?", pron: "[huur mücke kostar de]" },
  { id: "ph12", de: "Gute Reise!", sv: "God resa!", pron: "[guud réssa]" },
];

const BADGE_DATA = [
  { id: "doc_master", icon: "📄", name: "Bürokratie-Boss", desc: "Alle Dokumente erledigt" },
  { id: "van_master", icon: "🔧", name: "Schrauber-König", desc: "Wohnmobil-Check komplett" },
  { id: "packer", icon: "🎒", name: "Pack-Profi", desc: "Alles eingepackt" },
  { id: "navigator", icon: "🧭", name: "Navigator", desc: "Route komplett geplant" },
  { id: "south_planner", icon: "🗺️", name: "Südschweden-Planer", desc: "6+ Highlights eingeplant" },
  { id: "quiz_ace", icon: "🧠", name: "Schweden-Kenner", desc: "Quiz mit Bestnote bestanden" },
  { id: "linguist", icon: "🗣️", name: "Sprach-Talent", desc: "Alle Schwedisch-Karten gelernt" },
  { id: "level5", icon: "⭐", name: "Aufsteiger", desc: "Level 5 erreicht" },
  { id: "complete", icon: "🏆", name: "Reisefertig!", desc: "Alle Missionen abgeschlossen" },
];

const FACTS_DATA = [
  { title: "🛳️ Anreise nach Südschweden", text: "Schnellster Weg: Fähre Rostock–Trelleborg (ca. 6 Std.) – du landest direkt in Skåne. Alternativ über Dänemark und die Öresundbrücke nach Malmö. Früh buchen spart Geld." },
  { title: "🏖️ Skåne & Österlen", text: "Der äußerste Süden überrascht mit Sandstränden, Rapsfeldern, Apfelhöfen und Kunst. Highlights: Ystad, Ales Stenar und die Halbinsel Österlen." },
  { title: "🔮 Glasriket (Småland)", text: "Zwischen den Wäldern Smålands liegen berühmte Glashütten wie Kosta Boda und Orrefors. Viele bieten Vorführungen und Werksverkauf – schöner Regentag-Tipp." },
  { title: "🌬️ Öland – Sonneninsel", text: "Über die 6 km lange Ölandbrücke erreichbar. Windmühlen, das Schloss Borgholm, das karge Stora Alvaret (UNESCO) und viele Stellplätze – sonnigste Region Schwedens." },
  { title: "🚐 Wohnmobil-Übernachtung", text: "Das Jedermannsrecht gilt für Wohnmobile nur eingeschränkt. Eine Nacht zum Ausruhen ist oft ok – richtiges Campen braucht einen Stellplatz oder die Erlaubnis des Landbesitzers." },
  { title: "💳 Bargeldlos glücklich", text: "Schweden ist fast komplett bargeldlos. Kreditkarte/kontaktlos zahlst du überall – von der Hütte bis zur Toilette. Gezahlt wird in SEK, nicht in Euro." },
  { title: "🚦 Verkehr & Elche", text: "Lichtpflicht rund um die Uhr, 0,2 ‰ Promillegrenze, niedrige Ortslimits (30/40), Warnweste Pflicht. Auch in Småland queren Elche – v.a. in der Dämmerung vorsichtig fahren!" },
  { title: "🦟 Mückenschutz", text: "Rund um die vielen Seen Smålands gibt es im Sommer reichlich Mücken. Mückenspray, Moskitonetz und lange Kleidung einpacken." },
  { title: "♻️ Ver- & Entsorgung", text: "Viele Stellplätze und Tankstellen bieten 'Latrintömning' (Toiletten-Entsorgung) und Frischwasser. Apps wie Park4Night zeigen Stationen in ganz Südschweden." },
];
