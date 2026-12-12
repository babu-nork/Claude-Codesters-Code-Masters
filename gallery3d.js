/*
  KI-GENERIERT / KI-KENNZEICHNUNG
  ============================================================
  Projekt: Kunstgalerie N. A. GmbH – begehbare 3D-Ausstellung
  Erstellt: 02.12.2026
  Erstellt mit: KI-Unterstützung über Arena.ai Agent Mode

  Umfang der KI-Leistung:
  - Three.js-Raumkonzept, Geometrie, Materialien und Beleuchtung
  - Desktop-/Touch-Steuerung, Kollisionen, Minikarte und Werkverzeichnis
  - Vollbild-Werkansicht, deutsche Kurzinformationen und Quellenaufbereitung
  - HTML und CSS der zugehörigen Dateien

  Wichtig:
  - Es wurden KEINE Dateien in das GitHub-Repository geschrieben.
  - Die Bilddateien bleiben im vorhandenen Ordner "Kunstwerke".
  - Fehlende Künstler-, Orts- oder Jahresangaben sind ausdrücklich als
    nicht angegeben/nicht gesichert gekennzeichnet und nicht erfunden.
  - Die deutschen Texte sind KI-gestützte Zusammenfassungen der verlinkten
    Originalquellen und vor der Abgabe durch die Projektgruppe zu prüfen.
  ============================================================
*/

import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js";

/* ==========================================================
   1. WERKDATEN – aus GitHub / Kunstwerke + /quellen recherchiert
   KI-gestützte Zusammenstellung; Quellen bei jedem Werk.
   ========================================================== */

const ARTWORKS = [
  {
    id: "starry-night",
    title: "The Starry Night",
    artist: "Vincent van Gogh",
    artistDates: "1853–1890",
    year: "1889",
    origin: "Saint-Rémy-de-Provence, Frankreich",
    technique: "Öl auf Leinwand · 73,7 × 92,1 cm",
    location: "The Museum of Modern Art, New York",
    type: "Malerei · digitale Reproduktion",
    image: "Kunstwerke/canva-van-gogh-oil-painting-MADQ4yJL_nQ.jpg",
    alt: "The Starry Night – wirbelnder Nachthimmel über einem Dorf, Vincent van Gogh",
    aspect: 1.6,
    maxWidth: 3.2,
    maxHeight: 2.15,
    wall: "north",
    x: -8.6,
    history:
      "Van Gogh malte das Bild im Juni 1889 während seines Aufenthalts in der Heilanstalt Saint-Paul-de-Mausole. Ausgangspunkt war der Blick aus seinem Fenster; das Dorf und einzelne Bildelemente entstanden jedoch aus Erinnerung und Vorstellung.",
    context:
      "Die Zypresse, der ruhige Ort und der bewegte Himmel verbinden Beobachtung mit Ausdruck. Das Original gehört seit 1941 zur Sammlung des MoMA. Die Datei in dieser Ausstellung ist eine digitale Reproduktion, kein Foto eines ausgestellten Originals in unserer Galerie.",
    credit:
      "Bilddatei: „Van Gogh Oil Painting“ von user1469083764, Pixabay, über Canva. Werkdaten und historische Einordnung: The Museum of Modern Art, New York.",
    sources: [
      { label: "MoMA · Werkdatensatz", url: "https://www.moma.org/collection/works/79802" },
      { label: "Canva · Bilddatei", url: "https://www.canva.com/photos/MADQ4yJL_nQ-van-gogh-oil-painting/" },
      { label: "Pixabay · Ursprung", url: "https://pixabay.com/photos/starry-sky-van-gogh-oil-painting-1948523/" }
    ]
  },
  {
    id: "mona-lisa",
    title: "Mona Lisa",
    artist: "Leonardo da Vinci",
    artistDates: "1452–1519",
    year: "ca. 1503–1519",
    origin: "Italien / Frankreich · nicht abschließend gesichert",
    technique: "Öl auf Pappelholz · 77 × 53 cm",
    location: "Musée du Louvre, Paris",
    type: "Malerei · digitale Reproduktion",
    image: "Kunstwerke/canva-untitled-MADQ5hgKuwE.jpg",
    alt: "Mona Lisa – Porträt einer sitzenden Frau mit Landschaft im Hintergrund",
    aspect: 529 / 800,
    maxWidth: 2.0,
    maxHeight: 2.6,
    wall: "south",
    x: -8.6,
    history:
      "Das Porträt wurde nach heutigem Forschungsstand um 1503 begonnen und von Leonardo über viele Jahre weiterbearbeitet. Der Louvre datiert es auf etwa 1503–1519. Dargestellt ist nach traditioneller Auffassung Lisa Gherardini, die Ehefrau des Florentiner Kaufmanns Francesco del Giocondo.",
    context:
      "Leonardo behielt das Bild bis zu seinem Lebensende bei sich. Das weiche Sfumato, die Dreiviertelansicht und die imaginäre Landschaft machten es zu einem einflussreichen Modell der Porträtmalerei. Die digitale Datei zeigt das Original als Reproduktion.",
    credit:
      "Bilddatei: „Untitled“ von WikiImages, Pixabay, über Canva. Werkdaten: Musée du Louvre, Sammlung und pädagogisches Dossier zur Joconde.",
    sources: [
      { label: "Louvre · Sammlung", url: "https://collections.louvre.fr/en/ark:/53355/cl010062370" },
      { label: "Louvre · La Joconde", url: "https://focus.louvre.fr/en/la-joconde/information" },
      { label: "Canva · Bilddatei", url: "https://www.canva.com/photos/MADQ5hgKuwE/" }
    ]
  },
  {
    id: "bouquet-in-the-making",
    title: "Still Life with a Bouquet in the Making",
    artist: "Dirck de Bray",
    artistDates: "ca. 1635–1694",
    year: "1674",
    origin: "Niederlande · genauer Ort nicht belegt",
    technique: "Öl auf Holz · 40,5 × 35,7 cm",
    location: "Mauritshuis, Den Haag · Inv. 1166",
    type: "Malerei · CC0-Digitalisat",
    image: "Kunstwerke/canva-still-life-with-a-bouquet-in-the-making.-courtesy-of-mauritshuis,-europeana-MAEHNLuDR_c.jpg",
    alt: "Still Life with a Bouquet in the Making – halb gefüllte Vase und Blumen auf einem Tisch",
    aspect: 1389 / 1600,
    maxWidth: 2.25,
    maxHeight: 2.55,
    wall: "north",
    x: -2.9,
    history:
      "Das signierte und datierte Gemälde zeigt einen ungewöhnlichen Moment: Die Vase ist erst halb gefüllt, weitere Blumen liegen noch auf dem Tisch. Anemonen, Tulpen, Narzissen und Akeleien blühen alle im Frühling.",
    context:
      "Das Mauritshuis erwarb das Werk 2011. Die Provenienz führt unter anderem über eine Auktion bei Christie’s in London 1968, Sammlungen in Großbritannien, den USA und den Niederlanden sowie eine niederländische Privatsammlung. Der Künstler stammte aus einer Haarlemer Künstlerfamilie.",
    credit:
      "Digitalisat: Mauritshuis, Den Haag, über Europeana CC0 Images und Canva. Technische Daten, Beschreibung und Provenienz: Mauritshuis, Werkdatensatz 1166.",
    sources: [
      { label: "Mauritshuis · Werk 1166", url: "https://www.mauritshuis.nl/en/our-collection/artworks/1166-still-life-with-a-bouquet-in-the-making" },
      { label: "Canva / Europeana · Bild", url: "https://www.canva.com/photos/MAEHNLuDR_c-still-life-with-a-bouquet-in-the-making-courtesy-of-mauritshuis-europeana/" }
    ]
  },
  {
    id: "human-connection",
    title: "Artistic Representation of Human Connection",
    artist: "David Rojas Villalobos",
    artistDates: "Fotografie",
    year: "2024 · veröffentlicht am 04.11.",
    origin: "In der Quelle nicht angegeben",
    technique: "Digitale Fotografie · künstlerische Inszenierung",
    location: "Pexels / Canva · Online-Bestand",
    type: "Fotografie · kein separat nachgewiesenes Objekt",
    image: "Kunstwerke/Screenshot 2026-12-02 at 20-48-15 Artistic Representation of Human Connection - Photos by Canva.png",
    alt: "Zwei Hände strecken sich vor dunklem Hintergrund einander entgegen",
    aspect: 615 / 772,
    maxWidth: 2.2,
    maxHeight: 2.6,
    wall: "south",
    x: -2.9,
    history:
      "Die Aufnahme zeigt zwei Hände, die sich vor einem dunklen Hintergrund aufeinander zubewegen. David Rojas Villalobos veröffentlichte die Arbeit am 4. November 2024 auf Pexels; Canva führt sie unter dem hier verwendeten Titel.",
    context:
      "Es handelt sich um eine fotografische Inszenierung zum Thema menschliche Verbindung. Die Quelle nennt weder einen Aufnahmeort noch ein separates, älteres Kunstobjekt. Deshalb werden hierfür keine Künstler-, Orts- oder historischen Angaben ergänzt.",
    credit:
      "Foto: David Rojas Villalobos, Pexels, veröffentlicht am 04.11.2024; bereitgestellt über Canva. Die lokale Datei ist ein Screenshot der Canva-Quelle.",
    sources: [
      { label: "Pexels · Fotografie", url: "https://www.pexels.com/photo/artistic-representation-of-human-connection-29256690/" },
      { label: "Canva · Bilddatei", url: "https://www.canva.com/photos/MAGZMvabYU0-artistic-representation-of-human-connection/" }
    ]
  },
  {
    id: "marble-bust",
    title: "Classical Marble Bust in Art Gallery Setting",
    artist: "Yelena HeyTam",
    artistDates: "Fotografie · Büste: Künstler unbekannt",
    year: "2026 · aufgenommen am 21.02.",
    origin: "Aufnahmeort nicht angegeben",
    technique: "Digitale Fotografie · iPhone 13 Pro",
    location: "Pexels / Canva · Online-Bestand",
    type: "Fotografie einer klassischen Büste",
    image: "Kunstwerke/Screenshot 2026-12-02 at 20-48-57 Classical Marble Bust in Art Gallery Setting - Photos by Canva.png",
    alt: "Schwarz-Weiß-Fotografie einer klassischen Marmorbüste vor abstraktem Hintergrund",
    aspect: 896 / 696,
    maxWidth: 2.7,
    maxHeight: 2.25,
    wall: "north",
    x: 2.75,
    history:
      "Yelena HeyTam fotografierte die klassische Büste am 21. Februar 2026 und veröffentlichte die Schwarz-Weiß-Aufnahme am folgenden Tag auf Pexels. Das Bild verbindet die helle Skulptur mit einem abstrakten, dunklen Hintergrund.",
    context:
      "Die Quelle dokumentiert Kamera und Aufnahmedatum, nennt aber weder den Fotografen der Büste noch ihren Titel, ihr Entstehungsjahr oder den Ausstellungsort. Diese Informationen bleiben deshalb bewusst offen.",
    credit:
      "Foto: Yelena HeyTam, Pexels, 22.02.2026; über Canva. Die Angaben beziehen sich auf die Fotografie, nicht auf eine gesicherte Zuschreibung der abgebildeten Büste.",
    sources: [
      { label: "Pexels · Fotografie", url: "https://www.pexels.com/photo/classical-marble-bust-in-art-gallery-setting-36261389/" },
      { label: "Canva · Bilddatei", url: "https://www.canva.com/photos/MAHCpzPgfXw-classical-marble-bust-in-art-gallery-setting/" }
    ]
  },
  {
    id: "baroque-fresco",
    title: "Baroque Ceiling Fresco with Angels and Cherubs",
    artist: "Regan Dsouza",
    artistDates: "Fotografie · Fresko: Künstler unbekannt",
    year: "2026 · aufgenommen am 17.07.",
    origin: "Aufnahmeort in der Quelle nicht eindeutig angegeben",
    technique: "Digitale Fotografie · Canon EOS R6m2",
    location: "Pexels / Canva · Online-Bestand",
    type: "Fotografie eines barocken Deckenfreskos",
    image: "Kunstwerke/Screenshot 2026-12-02 at 20-49-29 Baroque Ceiling Fresco with Angels and Cherubs - Photos by Canva.png",
    alt: "Barockes Deckenfresko mit Engeln und Putten in warmen Farben",
    aspect: 896 / 598,
    maxWidth: 3.0,
    maxHeight: 2.2,
    wall: "south",
    x: 2.75,
    history:
      "Regan Dsouza nahm das Deckenfresko am 17. Juli 2026 auf und veröffentlichte die Fotografie am 18. Juli 2026 auf Pexels. Zu sehen sind Engel und Putten in einer himmlisch wirkenden barocken Komposition.",
    context:
      "Die Pexels-Schlagworte verweisen unter anderem auf Vatikanstadt und die Sixtinische Kapelle. Die Bildbeschreibung selbst belegt jedoch weder Künstler noch Gebäude oder Entstehungsjahr des Freskos. Diese Angaben werden daher nicht als gesicherte Werkdaten übernommen.",
    credit:
      "Foto: Regan Dsouza, Pexels, veröffentlicht am 18.07.2026; über Canva. Kameradaten laut Pexels: Canon EOS R6m2, 74 mm, f/4.5, ISO 2000.",
    sources: [
      { label: "Pexels · Fotografie", url: "https://www.pexels.com/photo/baroque-ceiling-fresco-with-angels-and-cherubs-38623658/" },
      { label: "Canva · Bilddatei", url: "https://www.canva.com/photos/MAHPv5qW2N4-baroque-ceiling-fresco-with-angels-and-cherubs/" }
    ]
  },
  {
    id: "painted-texture-background",
    title: "Painted Texture Background",
    artist: "eluela31 (Edith Lüthi)",
    artistDates: "Künstlerin und Fotografin · Pratteln, Schweiz",
    year: "2015 · aufgenommen am 09.08.",
    origin: "Nicht angegeben · Wirkungsort der Urheberin: Pratteln, Schweiz",
    technique: "Digitale Fotografie · Fujifilm X30 · Motivtechnik nicht angegeben",
    location: "Pixabay / Canva · Online-Bestand",
    type: "Fotografie einer abstrakten Mal- und Materialstruktur",
    image: "Kunstwerke/Screenshot 2026-12-02 at 22-16-21 Painted Texture Background - Photos by Canva.png",
    alt: "Painted Texture Background – abstrakte farbige Struktur mit expressiven Pinselspuren",
    aspect: 417 / 556,
    maxWidth: 2.0,
    maxHeight: 2.6,
    wall: "north",
    x: 8.45,
    history:
      "Die Urheberin eluela31 veröffentlichte die Aufnahme am 9. August 2015; der Pixabay-Datensatz nennt den 6. Juni 2017 als Upload-Datum. Canva führt dieselbe Datei unter dem Titel „Painted Texture Background“. Die lokale Datei ist ein hochformatiger Ausschnitt dieser Bildquelle.",
    context:
      "Das Bild zeigt eine abstrakte, farbige Struktur und wird bei Pixabay unter anderem mit den Begriffen „abstract“, „structure“, „expressive“ und „painting“ verschlagwortet. Der Datensatz belegt weder einen Aufnahmeort noch die genaue Technik des fotografierten Motivs. Diese Angaben bleiben deshalb offen; Pratteln ist der im Künstlerprofil genannte Wirkungsort, nicht ein gesicherter Entstehungsort dieses Bildes.",
    credit:
      "Bild: eluela31 (Edith Lüthi), Pixabay, über Canva. Aufnahmedatum und Kameradaten: Pixabay-Datensatz 2371826. Die Datei wurde aus dem aktuellen Ordner Kunstwerke übernommen.",
    sources: [
      { label: "Canva · Painted Texture Background", url: "https://www.canva.com/photos/MADQ5C2nUr8-painted-texture-background/" },
      { label: "Pixabay · Originaldatensatz", url: "https://pixabay.com/photos/abstract-art-background-structure-2371826/" },
      { label: "Pixabay · Profil eluela31", url: "https://pixabay.com/users/eluela31-4894494/" }
    ]
  },
  {
    id: "michelangelo-david",
    title: "David",
    artist: "Michelangelo Buonarroti",
    artistDates: "1475–1564",
    year: "1501–1504",
    origin: "Florenz, Republik Florenz (heute Italien)",
    technique: "Carrara-Marmor, gehauen (Höhe: 5,17 m)",
    location: "Galleria dell’Accademia, Florenz",
    type: "Rundplastik · Hochrenaissance",
    image: "Kunstwerke/canva-michelangelo's-david-sculpture-in-florence-MAG-8jhBwsA.webp",
    alt: "Marmorskulptur des biblischen David von Michelangelo in der Galleria dell’Accademia in Florenz",
    aspect: 4160 / 6240,
    maxWidth: 2.1,
    maxHeight: 2.6,
    wall: "south",
    x: 8.45,
    history:
      "Die Operai del Duomo (Dombauhütte von Florenz) beauftragten den erst 26-jährigen Michelangelo 1501 damit, einen bereits Jahrzehnte zuvor begonnenen, riesigen Block aus Carrara-Marmor zu vollenden. Nach der Fertigstellung 1504 wurde die über fünf Meter hohe Statue nicht wie ursprünglich geplant auf einem Strebepfeiler des Doms, sondern als politisches Freiheitssymbol der Republik Florenz vor dem Palazzo Vecchio aufgestellt. 1873 zog das Original zum Schutz vor Witterungseinflüssen in die eigens errichtete Tribuna der Galleria dell’Accademia um.",
    context:
      "Anders als frühere Darstellungen (etwa von Donatello oder Verrocchio), die David nach dem Sieg mit dem abgeschlagenen Haupt Goliaths zeigen, wählt Michelangelo den angespannten Moment unmittelbar vor dem Kampf: Die Schleuder ruht über der linken Schulter, der Blick ist konzentriert auf den Gegner gerichtet. Mit seiner klassischen Kontrapost-Haltung, der anatomischen Präzision und den leicht vergrößerten Händen und Kopfproportionen (ursprünglich für die Untersicht aus großer Höhe berechnet) gilt der David als Schlüsselwerk der italienischen Hochrenaissance.",
    credit:
      "Skulptur: Michelangelo Buonarroti (1501–1504), Galleria dell’Accademia, Florenz (gemeinfrei). Reproduktion / Foto: Canva-Medienbibliothek.",
    sources: [
      { label: "Canva · Foto-Seite", url: "https://www.canva.com/photos/MAG-8jhBwsA-michelangelos-david-skulptur-in-florence/" },
      { label: "Canva · Bilddatei", url: "https://marketplace.canva.com/hBwsA/MAG-8jhBwsA/1/s2/canva-michelangelo%27s-david-sculpture-in-florence-MAG-8jhBwsA.jpg" },
      { label: "Galleria dell’Accademia · David", url: "https://www.galleriaaccademiafirenze.it/en/artworks/david-michelangelo/" }
    ]
  }
];

/* ==========================================================
   2. DOM, Zustand und Konstanten
   ========================================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const dom = {
  canvas: $("#gallery-canvas"),
  loading: $("#loading-screen"),
  loadingBar: $("#loading-bar"),
  loadingStatus: $("#loading-status"),
  intro: $("#intro-screen"),
  start: $("#start-button"),
  pause: $("#pause-screen"),
  pauseTitle: $("#pause-title"),
  pauseCopy: $("#pause-copy"),
  resume: $("#resume-button"),
  prompt: $("#artwork-prompt"),
  promptTitle: $("#prompt-title"),
  crosshair: $("#crosshair"),
  toast: $("#toast"),
  index: $("#artwork-index"),
  indexBackdrop: $("#index-backdrop"),
  artworkList: $("#artwork-list"),
  dialog: $("#artwork-dialog"),
  modalImage: $("#modal-image"),
  modalImageWrap: $(".modal-image-wrap"),
  modalVisual: $("#modal-visual"),
  modalSources: $("#modal-sources"),
  minimap: $("#minimap"),
  mobileControls: $("#mobile-controls"),
  joystick: $("#joystick"),
  joystickKnob: $("#joystick-knob")
};

const isTouch = window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (isTouch) {
  const promptKey = document.querySelector(".prompt-key");
  if (promptKey) {
    promptKey.textContent = "TAP";
    promptKey.style.width = "auto";
    promptKey.style.padding = "0 7px";
    promptKey.style.fontSize = "8px";
  }
  const promptAction = document.querySelector(".prompt-action");
  if (promptAction) promptAction.textContent = "Antippen ↗";
}

const state = {
  loaded: false,
  started: false,
  paused: true,
  pointerLocked: false,
  pointerLockUnavailable: false,
  modalOpen: false,
  indexOpen: false,
  helpOpen: false,
  currentModal: 0,
  hovered: null,
  loadErrors: [],
  bobTime: 0
};

const ROOM = { halfX: 13.35, halfZ: 7.3, eye: 1.68 };
const keys = Object.create(null);
const obstacles = [];
const interactiveMeshes = [];
const artworkRuntime = [];
const clock = new THREE.Clock();
const raycaster = new THREE.Raycaster();
const pointerNdc = new THREE.Vector2(0, 0);
const moveVector = new THREE.Vector3();
const joystick = { x: 0, y: 0, pointerId: null };
const lookDrag = { pointerId: null, x: 0, y: 0, distance: 0 };

let scene;
let camera;
let renderer;
let yaw = -Math.PI / 2;
let pitch = -0.02;
let toastTimer;
let lastMinimapUpdate = 0;

/* ==========================================================
   3. Three.js-Grundgerüst und prozedurale Materialien
   ========================================================== */

function initThree() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x171914);
  scene.fog = new THREE.Fog(0x171914, 27, 53);

  camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.06, 90);
  camera.position.set(-11.1, ROOM.eye, 0);
  camera.rotation.order = "YXZ";

  renderer = new THREE.WebGLRenderer({
    canvas: dom.canvas,
    antialias: true,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const hemisphere = new THREE.HemisphereLight(0xfffcf5, 0x403a31, 1.85);
  scene.add(hemisphere);

  const sun = new THREE.DirectionalLight(0xfff7e8, 2.35);
  sun.position.set(-5, 5.1, 2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -17;
  sun.shadow.camera.right = 17;
  sun.shadow.camera.top = 12;
  sun.shadow.camera.bottom = -12;
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 18;
  sun.shadow.bias = -0.00025;
  scene.add(sun);

  const warmFill = new THREE.DirectionalLight(0xe2d5ba, 0.65);
  warmFill.position.set(9, 3.5, -4);
  scene.add(warmFill);
}

function canvasTexture(canvas, repeatX = 1, repeatY = 1) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return texture;
}

function makeFloorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#8d877b";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 17000; i++) {
    const shade = 105 + Math.floor(Math.random() * 55);
    ctx.fillStyle = `rgba(${shade + 17},${shade + 12},${shade + 3},${Math.random() * 0.075})`;
    const size = Math.random() * 2 + 0.3;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, size, size);
  }

  ctx.strokeStyle = "rgba(53,48,41,.27)";
  ctx.lineWidth = 3;
  ctx.strokeRect(1, 1, 510, 510);
  ctx.strokeStyle = "rgba(236,226,205,.19)";
  ctx.lineWidth = 1;
  ctx.strokeRect(5, 5, 502, 502);

  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    let x = Math.random() * 512;
    let y = -20;
    ctx.moveTo(x, y);
    for (let j = 0; j < 6; j++) {
      x += (Math.random() - .5) * 40;
      y += 95;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "rgba(65,59,49,.035)";
    ctx.lineWidth = 1 + Math.random() * 2;
    ctx.stroke();
  }
  return canvasTexture(canvas, 6, 4);
}

function makeWallTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#d7d1c4";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8500; i++) {
    const value = 160 + Math.floor(Math.random() * 75);
    ctx.fillStyle = `rgba(${value},${value},${value - 8},.04)`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 1, 1);
  }
  return canvasTexture(canvas, 8, 2);
}

function makeTextPanelTexture({ eyebrow, title, subtitle, width = 1024, height = 512, dark = false }) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = dark ? "#1d201a" : "#d7d1c4";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = dark ? "#c7ad75" : "#746440";
  ctx.font = "500 22px Arial";
  ctx.letterSpacing = "5px";
  ctx.fillText(eyebrow.toUpperCase(), 70, 78);

  ctx.fillStyle = dark ? "#f0ebdf" : "#272922";
  ctx.font = "500 77px Georgia";
  const lines = title.split("\n");
  lines.forEach((line, index) => ctx.fillText(line, 65, 192 + index * 88));

  ctx.fillStyle = dark ? "#95978c" : "#64645b";
  ctx.font = "24px Arial";
  ctx.fillText(subtitle, 70, height - 62);
  return canvasTexture(canvas);
}

function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
}

/* ==========================================================
   4. Architektur und Ausstattung
   KI-generiertes Raumkonzept: heller, ruhiger Museumssaal.
   ========================================================== */

function buildRoom() {
  const floorMaterial = new THREE.MeshStandardMaterial({
    map: makeFloorTexture(),
    color: 0xd0c9ba,
    roughness: 0.53,
    metalness: 0.08
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(27, 15), floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const wallMaterial = new THREE.MeshStandardMaterial({
    map: makeWallTexture(),
    color: 0xd8d2c6,
    roughness: 0.94,
    metalness: 0
  });
  const darkTrim = new THREE.MeshStandardMaterial({ color: 0x37382f, roughness: .58, metalness: .18 });
  const brass = new THREE.MeshStandardMaterial({ color: 0x9e8556, roughness: .3, metalness: .72 });

  const wallSpecs = [
    { size: [27, 5.6, .24], pos: [0, 2.8, -7.52] },
    { size: [27, 5.6, .24], pos: [0, 2.8, 7.52] },
    { size: [.24, 5.6, 15], pos: [-13.52, 2.8, 0] },
    { size: [.24, 5.6, 15], pos: [13.52, 2.8, 0] }
  ];
  wallSpecs.forEach(({ size, pos }) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(...size), wallMaterial);
    wall.position.set(...pos);
    wall.receiveShadow = true;
    scene.add(wall);
  });

  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(27, 15),
    new THREE.MeshStandardMaterial({ color: 0xd8d5cc, roughness: .96 })
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 5.6;
  scene.add(ceiling);

  // Sockelleisten und feine Messinglinie.
  [
    { size: [27, .18, .08], pos: [0, .09, -7.35] },
    { size: [27, .18, .08], pos: [0, .09, 7.35] },
    { size: [.08, .18, 15], pos: [-13.35, .09, 0] },
    { size: [.08, .18, 15], pos: [13.35, .09, 0] }
  ].forEach(({ size, pos }) => {
    const base = new THREE.Mesh(new THREE.BoxGeometry(...size), darkTrim);
    base.position.set(...pos);
    scene.add(base);
  });

  [
    { size: [27, .018, .025], pos: [0, .23, -7.30] },
    { size: [27, .018, .025], pos: [0, .23, 7.30] }
  ].forEach(({ size, pos }) => {
    const line = new THREE.Mesh(new THREE.BoxGeometry(...size), brass);
    line.position.set(...pos);
    scene.add(line);
  });

  // Langer, matter Läufer in der Mittelachse.
  const runner = new THREE.Mesh(
    new THREE.PlaneGeometry(20.5, 2.25),
    new THREE.MeshStandardMaterial({ color: 0x31453d, roughness: 1 })
  );
  runner.rotation.x = -Math.PI / 2;
  runner.position.set(.7, .012, 0);
  runner.receiveShadow = true;
  scene.add(runner);

  [-1.04, 1.04].forEach((z) => {
    const border = new THREE.Mesh(
      new THREE.PlaneGeometry(20.5, .025),
      new THREE.MeshBasicMaterial({ color: 0xb39a66 })
    );
    border.rotation.x = -Math.PI / 2;
    border.position.set(.7, .018, z);
    scene.add(border);
  });

  // Deckenkassetten und Oberlicht.
  for (let x = -11; x <= 11; x += 4.4) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(.16, .18, 15), darkTrim);
    beam.position.set(x, 5.46, 0);
    scene.add(beam);
  }

  const skylightMaterial = new THREE.MeshBasicMaterial({ color: 0xf5f1df });
  const skylight = new THREE.Mesh(new THREE.PlaneGeometry(17.5, 2.55), skylightMaterial);
  skylight.rotation.x = Math.PI / 2;
  skylight.position.set(0, 5.51, 0);
  scene.add(skylight);

  for (let x = -8; x <= 8; x += 4) {
    const divider = new THREE.Mesh(new THREE.BoxGeometry(.07, .06, 2.6), darkTrim);
    divider.position.set(x, 5.45, 0);
    scene.add(divider);
  }

  // Lichtschienen und Strahler.
  [-4.3, 4.3].forEach((z) => {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 23, 10), darkTrim);
    rail.rotation.z = Math.PI / 2;
    rail.position.set(0, 4.92, z);
    scene.add(rail);

    for (let x = -9; x <= 9; x += 3.6) {
      const fixture = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(.09, .13, .28, 16), darkTrim);
      body.position.y = -.17;
      fixture.add(body);
      const glow = new THREE.Mesh(
        new THREE.CircleGeometry(.095, 16),
        new THREE.MeshBasicMaterial({ color: 0xffe7b0 })
      );
      glow.rotation.x = Math.PI / 2;
      glow.position.y = -.32;
      fixture.add(glow);
      fixture.position.set(x, 4.88, z);
      scene.add(fixture);
    }
  });

  // Ausstellungszeichen an der Stirnwand.
  const endSign = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 2.6),
    new THREE.MeshBasicMaterial({
      map: makeTextPanelTexture({
        eyebrow: "Ausstellung 2026 / 2027",
        title: "KUNST,\nDIE BLEIBT.",
        subtitle: "Acht Positionen · Ein Dialog"
      })
    })
  );
  endSign.rotation.y = -Math.PI / 2;
  endSign.position.set(13.375, 2.9, 0);
  scene.add(endSign);

  const entranceSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.1, 1.55),
    new THREE.MeshBasicMaterial({
      map: makeTextPanelTexture({
        eyebrow: "Kunstgalerie N. A. GmbH",
        title: "WILLKOMMEN",
        subtitle: "Der Rundgang beginnt hier",
        dark: true
      })
    })
  );
  entranceSign.rotation.y = Math.PI / 2;
  entranceSign.position.set(-13.37, 2.75, 0);
  scene.add(entranceSign);

  addBench(-2.1, 0, 0);
  addBench(6.1, 0, 0);
  addPlant(-12.1, -6.25);
  addPlant(-12.1, 6.25);
  addPlant(12.15, -6.25);
  addPlant(12.15, 6.25);
  addDustParticles();
}

function addBench(x, y, z) {
  const group = new THREE.Group();
  const upholstery = new THREE.MeshStandardMaterial({ color: 0x31463c, roughness: .82 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x40352a, roughness: .55 });
  const metal = new THREE.MeshStandardMaterial({ color: 0x625c4f, roughness: .35, metalness: .75 });

  const seat = new THREE.Mesh(new THREE.BoxGeometry(2.7, .2, .82), upholstery);
  seat.position.y = .62;
  seat.castShadow = true;
  seat.receiveShadow = true;
  group.add(seat);

  const woodBase = new THREE.Mesh(new THREE.BoxGeometry(2.55, .1, .7), wood);
  woodBase.position.y = .47;
  group.add(woodBase);

  [-1.03, 1.03].forEach((legX) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(.11, .48, .58), metal);
    leg.position.set(legX, .23, 0);
    leg.castShadow = true;
    group.add(leg);
  });

  group.position.set(x, y, z);
  scene.add(group);
  obstacles.push({ minX: x - 1.52, maxX: x + 1.52, minZ: z - .57, maxZ: z + .57 });
}

function addPlant(x, z) {
  const group = new THREE.Group();
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(.37, .28, .64, 24),
    new THREE.MeshStandardMaterial({ color: 0x6b6253, roughness: .88 })
  );
  pot.position.y = .32;
  pot.castShadow = true;
  group.add(pot);

  const soil = new THREE.Mesh(
    new THREE.CircleGeometry(.31, 24),
    new THREE.MeshStandardMaterial({ color: 0x241d16, roughness: 1 })
  );
  soil.rotation.x = -Math.PI / 2;
  soil.position.y = .645;
  group.add(soil);

  const leafMaterial = new THREE.MeshStandardMaterial({ color: 0x334c38, roughness: .85 });
  for (let i = 0; i < 11; i++) {
    const angle = (i / 11) * Math.PI * 2;
    const height = 1.05 + (i % 4) * .22;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(.012, .018, height, 6), leafMaterial);
    stem.position.set(Math.cos(angle) * .12, .62 + height / 2, Math.sin(angle) * .12);
    stem.rotation.z = Math.cos(angle) * .22;
    stem.rotation.x = Math.sin(angle) * .22;
    group.add(stem);

    const leaf = new THREE.Mesh(new THREE.SphereGeometry(.23, 10, 7), leafMaterial);
    leaf.scale.set(.65, 1.5, .25);
    leaf.position.set(Math.cos(angle) * .31, .72 + height, Math.sin(angle) * .31);
    leaf.rotation.z = Math.cos(angle) * -.55;
    leaf.rotation.y = -angle;
    group.add(leaf);
  }

  group.position.set(x, 0, z);
  scene.add(group);
  obstacles.push({ minX: x - .47, maxX: x + .47, minZ: z - .47, maxZ: z + .47 });
}

function addDustParticles() {
  const count = 320;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - .5) * 25;
    positions[i * 3 + 1] = .4 + Math.random() * 4.8;
    positions[i * 3 + 2] = (Math.random() - .5) * 13.5;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const dust = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      color: 0xffe8b5,
      size: .012,
      transparent: true,
      opacity: .28,
      depthWrite: false
    })
  );
  scene.add(dust);
}

/* ==========================================================
   5. Kunstwerke, Rahmen, Museumsschilder und Bildlampen
   ========================================================== */

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  const visible = lines.slice(0, maxLines);
  if (lines.length > maxLines) {
    visible[maxLines - 1] = `${visible[maxLines - 1].replace(/\s+\S*$/, "")} …`;
  }
  visible.forEach((entry, index) => ctx.fillText(entry, x, y + index * lineHeight));
  return y + (visible.length - 1) * lineHeight;
}

function makeMuseumLabel(art, index) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 384;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f3f0e7";
  ctx.fillRect(0, 0, 768, 384);
  ctx.strokeStyle = "#c7c0b1";
  ctx.lineWidth = 3;
  ctx.strokeRect(8, 8, 752, 368);

  ctx.fillStyle = "#7c6b47";
  ctx.font = "600 21px Arial";
  ctx.fillText(`${String(index + 1).padStart(2, "0")} / 08`, 38, 47);
  ctx.textAlign = "right";
  ctx.fillStyle = "#969186";
  ctx.font = "18px Arial";
  ctx.fillText("KUNSTGALERIE N. A.", 730, 47);
  ctx.textAlign = "left";

  ctx.fillStyle = "#24261f";
  ctx.font = "600 39px Georgia";
  const titleBottom = wrapCanvasText(ctx, art.title, 38, 112, 690, 43, 3);

  ctx.fillStyle = "#55564e";
  ctx.font = "27px Arial";
  const artistLine = art.artist.length > 43 ? `${art.artist.slice(0, 41)}…` : art.artist;
  ctx.fillText(artistLine, 38, titleBottom + 57);

  ctx.fillStyle = "#7b6d4f";
  ctx.font = "24px Georgia";
  const year = art.year.length > 32 ? art.year.slice(0, 31) : art.year;
  ctx.fillText(year, 38, 338);
  return canvasTexture(canvas);
}

function makeFallbackTexture(art) {
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = Math.round(800 / art.aspect);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#30332b";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#9c885e";
  ctx.lineWidth = 8;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);
  ctx.fillStyle = "#e5ddca";
  ctx.font = "40px Georgia";
  ctx.textAlign = "center";
  wrapCanvasText(ctx, art.title, canvas.width / 2, canvas.height / 2, 650, 50, 3);
  return canvasTexture(canvas);
}

function createArtwork(art, index, texture) {
  const aspect = art.aspect;
  let width = art.maxWidth;
  let height = width / aspect;
  if (height > art.maxHeight) {
    height = art.maxHeight;
    width = height * aspect;
  }

  const group = new THREE.Group();
  group.position.set(art.x, 2.55, art.wall === "north" ? -7.34 : 7.34);
  if (art.wall === "south") group.rotation.y = Math.PI;

  const frameMaterial = new THREE.MeshStandardMaterial({
    color: 0x5b472c,
    roughness: .32,
    metalness: .42
  });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(width + .22, height + .22, .13), frameMaterial);
  frame.castShadow = true;
  frame.receiveShadow = true;
  group.add(frame);

  const innerGold = new THREE.Mesh(
    new THREE.BoxGeometry(width + .09, height + .09, .035),
    new THREE.MeshStandardMaterial({ color: 0xb3945c, roughness: .27, metalness: .68 })
  );
  innerGold.position.z = .078;
  group.add(innerGold);

  const mat = new THREE.Mesh(
    new THREE.PlaneGeometry(width + .025, height + .025),
    new THREE.MeshBasicMaterial({ color: 0xeee9dc })
  );
  mat.position.z = .1;
  group.add(mat);

  const imageMaterial = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
  const image = new THREE.Mesh(new THREE.PlaneGeometry(width, height), imageMaterial);
  image.position.z = .108;
  image.userData.artworkIndex = index;
  group.add(image);
  interactiveMeshes.push(image);

  const hitbox = new THREE.Mesh(
    new THREE.PlaneGeometry(width + .3, height + .3),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  hitbox.position.z = .14;
  hitbox.userData.artworkIndex = index;
  group.add(hitbox);
  interactiveMeshes.push(hitbox);

  // Bilderleuchte als schlankes Architekturelement.
  const lampMaterial = new THREE.MeshStandardMaterial({ color: 0x403a2e, roughness: .28, metalness: .82 });
  const lampBar = new THREE.Mesh(new THREE.BoxGeometry(width * .48, .055, .09), lampMaterial);
  lampBar.position.set(0, height / 2 + .26, .21);
  group.add(lampBar);
  [-width * .2, width * .2].forEach((lampX) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(.025, .2, .025), lampMaterial);
    arm.position.set(lampX, height / 2 + .16, .14);
    group.add(arm);
  });
  const lampGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(width * .4, .018),
    new THREE.MeshBasicMaterial({ color: 0xffe2a6 })
  );
  lampGlow.position.set(0, height / 2 + .228, .22);
  group.add(lampGlow);

  // Schild seitlich rechts aus Besucherperspektive.
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, .75),
    new THREE.MeshBasicMaterial({ map: makeMuseumLabel(art, index), toneMapped: false })
  );
  label.position.set(width / 2 + .96, -.18, .075);
  group.add(label);

  const labelPin = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .018, 10), lampMaterial);
  labelPin.rotation.x = Math.PI / 2;
  labelPin.position.set(width / 2 + .96, .26, .07);
  group.add(labelPin);

  // Dezentes Licht nur an jeder zweiten Position, um Draw Calls zu begrenzen.
  if (index % 2 === 0) {
    const pictureLight = new THREE.PointLight(0xffdf9f, 4.5, 5.2, 1.7);
    pictureLight.position.set(0, height / 2 + .1, 1.15);
    group.add(pictureLight);
  }

  scene.add(group);

  const normal = art.wall === "north" ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 0, -1);
  const viewPosition = new THREE.Vector3(
    art.x,
    ROOM.eye,
    art.wall === "north" ? -4.55 : 4.55
  );
  artworkRuntime.push({
    group,
    frameMaterial,
    imageMaterial,
    normal,
    viewPosition,
    width,
    height
  });
}

function loadOptimizedArtwork(art) {
  // Die Originaldateien bleiben für die Vollbildansicht unangetastet.
  // Für den 3D-Raum wird eine maximal 2048 px große GPU-Fassung erzeugt.
  // Das verhindert insbesondere beim 4160 × 6240 px großen Unsplash-Foto
  // unnötig hohen Grafikspeicherverbrauch auf Smartphones.
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => {
      const maxTextureSize = Math.min(2048, renderer.capabilities.maxTextureSize);
      const scale = Math.min(1, maxTextureSize / image.naturalWidth, maxTextureSize / image.naturalHeight);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const ctx = canvas.getContext("2d", { alpha: false });
      ctx.fillStyle = "#20211d";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      resolve(texture);
    };
    image.onerror = reject;
    image.src = encodeURI(art.image);
  });
}

async function createAllArtworks() {
  let loaded = 0;
  const update = () => {
    loaded += 1;
    const percent = Math.round((loaded / ARTWORKS.length) * 100);
    dom.loadingBar.style.width = `${percent}%`;
    dom.loadingStatus.textContent = `${loaded} von ${ARTWORKS.length} Bilddateien vorbereitet …`;
  };

  // Bewusst nacheinander laden: Das senkt den Speicherbedarf beim Decoding.
  for (let index = 0; index < ARTWORKS.length; index++) {
    const art = ARTWORKS[index];
    let texture;
    try {
      texture = await loadOptimizedArtwork(art);
    } catch {
      state.loadErrors.push(art.title);
      texture = makeFallbackTexture(art);
    }
    createArtwork(art, index, texture);
    update();
  }
}

/* ==========================================================
   6. Werkverzeichnis, Vollbilddialog und Quellen
   ========================================================== */

function buildArtworkIndex() {
  ARTWORKS.forEach((art, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `${art.title} von ${art.artist} – im Raum ansehen`);

    const number = document.createElement("span");
    number.className = "list-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const thumb = document.createElement("img");
    thumb.className = "list-thumb";
    thumb.src = encodeURI(art.image);
    thumb.alt = "";
    thumb.loading = "lazy";

    const copy = document.createElement("span");
    copy.className = "list-copy";
    const title = document.createElement("strong");
    title.textContent = art.title;
    const artist = document.createElement("small");
    artist.textContent = `${art.artist} · ${art.year}`;
    copy.append(title, artist);

    const arrow = document.createElement("span");
    arrow.className = "list-arrow";
    arrow.textContent = "↗";
    arrow.setAttribute("aria-hidden", "true");

    button.append(number, thumb, copy, arrow);
    button.addEventListener("click", () => goToArtwork(index));
    item.append(button);
    dom.artworkList.append(item);
  });
}

function fitArtworkImage() {
  // KI-FIX: Das Bild wird auf seine tatsächlichen Seitenverhältnisse
  // eingepasst. Gerade Hochformate sollen vollständig sichtbar bleiben und
  // weder im Dialog noch in der nativen Vollbildansicht beschnitten werden.
  const image = dom.modalImage;
  const wrap = dom.modalImageWrap;
  if (!image.naturalWidth || !image.naturalHeight || !wrap) return;

  const style = window.getComputedStyle(wrap);
  const availableWidth = Math.max(
    1,
    wrap.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
  );
  const availableHeight = Math.max(
    1,
    wrap.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
  );
  const scale = Math.min(
    availableWidth / image.naturalWidth,
    availableHeight / image.naturalHeight
  );
  const width = Math.max(1, Math.floor(image.naturalWidth * scale));
  const height = Math.max(1, Math.floor(image.naturalHeight * scale));
  const orientation = image.naturalHeight > image.naturalWidth ? "portrait" : "landscape";

  image.style.width = `${width}px`;
  image.style.height = `${height}px`;
  image.dataset.orientation = orientation;
  wrap.dataset.orientation = orientation;
}

function fillArtworkDialog(index) {
  const art = ARTWORKS[index];
  state.currentModal = index;
  dom.modalImage.onload = () => {
    fitArtworkImage();
    window.requestAnimationFrame(fitArtworkImage);
  };
  dom.modalImage.src = encodeURI(art.image);
  dom.modalImage.alt = art.alt;
  dom.modalImage.dataset.orientation = art.aspect < 1 ? "portrait" : "landscape";
  $("#modal-image-caption").textContent = `${String(index + 1).padStart(2, "0")} / 08 · ${art.title}`;
  $("#modal-kicker").textContent = `Werk ${String(index + 1).padStart(2, "0")} · Großer Saal`;
  $("#modal-title").textContent = art.title;
  $("#modal-artist").textContent = `${art.artist} · ${art.artistDates}`;
  $("#modal-type").textContent = art.type;
  $("#modal-year").textContent = art.year;
  $("#modal-origin").textContent = art.origin;
  $("#modal-technique").textContent = art.technique;
  $("#modal-location").textContent = art.location;
  $("#modal-history").textContent = art.history;
  $("#modal-context").textContent = art.context;
  $("#modal-credit").textContent = art.credit;
  $("#modal-counter").textContent = `${String(index + 1).padStart(2, "0")} / 08`;

  dom.modalSources.replaceChildren();
  art.sources.forEach((source) => {
    const link = document.createElement("a");
    link.href = source.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `${source.label} ↗`;
    dom.modalSources.append(link);
  });

  const details = $(".modal-details");
  if (details) details.scrollTop = 0;
}

function openArtwork(index) {
  if (!state.loaded || !ARTWORKS[index]) return;
  fillArtworkDialog(index);
  state.modalOpen = true;
  state.paused = true;
  if (document.pointerLockElement) document.exitPointerLock();
  if (!dom.dialog.open) dom.dialog.showModal();
  document.body.classList.remove("is-walking");
  syncUI();
}

function closeArtwork() {
  if (!dom.dialog.open) return;

  // KI-FIX: Der Klick auf „Schließen“ ist bereits eine Nutzeraktion. Die
  // Pointer-Lock-Anfrage wird deshalb noch in demselben Ablauf gestellt.
  // So kann der Rundgang ohne einen zusätzlichen Klick in den Raum direkt
  // weitergehen. Falls der Browser Pointer Lock ablehnt, übernimmt der
  // vorhandene Freie-Blick-Modus ohne Pause.
  const resumeDirectly = state.started && !isTouch;
  dom.dialog.close();

  if (state.started) {
    state.paused = false;
    syncUI();
  }
  if (resumeDirectly) requestWalk();
}

function stepArtwork(direction) {
  const next = (state.currentModal + direction + ARTWORKS.length) % ARTWORKS.length;
  fillArtworkDialog(next);
}

function openIndex() {
  state.indexOpen = true;
  state.paused = true;
  if (document.pointerLockElement) document.exitPointerLock();
  dom.index.classList.add("is-open");
  dom.index.setAttribute("aria-hidden", "false");
  dom.indexBackdrop.hidden = false;
  document.body.classList.remove("is-walking");
  syncUI();
  window.setTimeout(() => $("#close-index").focus(), 250);
}

function closeIndex(showPause = true) {
  state.indexOpen = false;
  dom.index.classList.remove("is-open");
  dom.index.setAttribute("aria-hidden", "true");
  dom.indexBackdrop.hidden = true;
  if (isTouch) state.paused = false;
  else if (!showPause) state.paused = false;
  syncUI();
}

function goToArtwork(index) {
  const runtime = artworkRuntime[index];
  if (!runtime) return;
  closeIndex(false);
  camera.position.copy(runtime.viewPosition);
  yaw = ARTWORKS[index].wall === "north" ? 0 : Math.PI;
  pitch = 0.16;
  updateCameraRotation();

  if (isTouch || state.pointerLockUnavailable) {
    state.paused = false;
    showToast(`Du stehst jetzt vor „${ARTWORKS[index].title}“.`);
  } else {
    state.paused = true;
    dom.pauseTitle.textContent = ARTWORKS[index].title;
    dom.pauseCopy.textContent = "Du stehst jetzt direkt vor diesem Werk. Setze den Rundgang fort, um es im Raum zu öffnen.";
  }
  updateMinimap();
  syncUI();
}

function openHelp() {
  state.helpOpen = true;
  state.paused = true;
  if (document.pointerLockElement) document.exitPointerLock();
  $("#help-dialog").showModal();
  document.body.classList.remove("is-walking");
  syncUI();
}

function closeHelp() {
  if ($("#help-dialog").open) $("#help-dialog").close();
}

/* ==========================================================
   7. Bewegung, Kollision und Blicksteuerung
   ========================================================== */

function updateCameraRotation() {
  camera.rotation.order = "YXZ";
  camera.rotation.y = yaw;
  camera.rotation.x = pitch;
  camera.rotation.z = 0;
}

function collides(x, z) {
  const radius = .32;
  if (x < -ROOM.halfX + radius || x > ROOM.halfX - radius || z < -ROOM.halfZ + radius || z > ROOM.halfZ - radius) {
    return true;
  }
  return obstacles.some((box) => (
    x + radius > box.minX && x - radius < box.maxX &&
    z + radius > box.minZ && z - radius < box.maxZ
  ));
}

function updatePlayer(delta) {
  if (!state.started || state.paused || state.modalOpen || state.indexOpen || state.helpOpen) return;

  let forwardInput = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
  let sideInput = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0);
  forwardInput += joystick.y;
  sideInput += joystick.x;

  const magnitude = Math.hypot(forwardInput, sideInput);
  if (magnitude > 1) {
    forwardInput /= magnitude;
    sideInput /= magnitude;
  }

  const moving = Math.abs(forwardInput) + Math.abs(sideInput) > .05;
  if (moving) {
    const speed = (keys.ShiftLeft || keys.ShiftRight ? 4.25 : 2.35);
    const forwardX = -Math.sin(yaw);
    const forwardZ = -Math.cos(yaw);
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);

    moveVector.set(
      (forwardX * forwardInput + rightX * sideInput) * speed * delta,
      0,
      (forwardZ * forwardInput + rightZ * sideInput) * speed * delta
    );

    const nextX = camera.position.x + moveVector.x;
    if (!collides(nextX, camera.position.z)) camera.position.x = nextX;
    const nextZ = camera.position.z + moveVector.z;
    if (!collides(camera.position.x, nextZ)) camera.position.z = nextZ;

    if (!reducedMotion) state.bobTime += delta * speed * 3.5;
  }

  const bob = moving && !reducedMotion ? Math.sin(state.bobTime) * .014 : 0;
  camera.position.y = THREE.MathUtils.lerp(camera.position.y, ROOM.eye + bob, .35);
  updateCameraRotation();
}

function setHover(index) {
  if (state.hovered === index) return;
  if (state.hovered !== null && artworkRuntime[state.hovered]) {
    artworkRuntime[state.hovered].frameMaterial.color.setHex(0x5b472c);
    artworkRuntime[state.hovered].frameMaterial.emissive?.setHex(0x000000);
  }
  state.hovered = index;
  if (index !== null && artworkRuntime[index]) {
    artworkRuntime[index].frameMaterial.color.setHex(0x9c7d47);
    dom.crosshair.classList.add("is-active");
    dom.prompt.hidden = false;
    dom.promptTitle.textContent = ARTWORKS[index].title;
    if (state.pointerLockUnavailable) dom.canvas.style.cursor = "pointer";
  } else {
    dom.crosshair.classList.remove("is-active");
    dom.prompt.hidden = true;
    dom.canvas.style.cursor = "";
  }
}

function raycastArtwork(ndc = pointerNdc, maxDistance = 6) {
  if (!state.loaded) return null;
  raycaster.setFromCamera(ndc, camera);
  raycaster.far = maxDistance;
  const hits = raycaster.intersectObjects(interactiveMeshes, false);
  if (!hits.length) return null;
  return { index: hits[0].object.userData.artworkIndex, distance: hits[0].distance };
}

function updateAim() {
  if (!state.started || state.paused || state.modalOpen || state.indexOpen || state.helpOpen) {
    setHover(null);
    return;
  }
  const hit = raycastArtwork(new THREE.Vector2(0, 0), 6);
  setHover(hit ? hit.index : null);
}

function openAimedArtwork() {
  if (state.hovered !== null) {
    openArtwork(state.hovered);
    return;
  }
  let nearest = null;
  let nearestDistance = 3.5;
  artworkRuntime.forEach((runtime, index) => {
    const distance = camera.position.distanceTo(runtime.group.position);
    if (distance < nearestDistance) {
      nearest = index;
      nearestDistance = distance;
    }
  });
  if (nearest !== null) openArtwork(nearest);
  else showToast("Geh näher an ein Kunstwerk oder richte den Blick darauf.");
}

function requestWalk() {
  if (!state.loaded) return;
  state.started = true;
  dom.intro.hidden = true;

  if (isTouch || !dom.canvas.requestPointerLock) {
    state.pointerLockUnavailable = true;
    state.paused = false;
    document.body.classList.add("is-walking");
    syncUI();
    return;
  }

  try {
    const result = dom.canvas.requestPointerLock();
    if (result && typeof result.catch === "function") {
      result.catch(() => enableFreeLook());
    }
  } catch {
    enableFreeLook();
  }
}

function enableFreeLook() {
  state.pointerLockUnavailable = true;
  state.paused = false;
  dom.pause.hidden = true;
  document.body.classList.add("is-walking");
  showToast("Freier Blickmodus: Ziehe mit gedrückter Maustaste, um dich umzusehen.");
  syncUI();
}

function syncUI() {
  const showPause = state.started && state.paused && !state.modalOpen && !state.indexOpen && !state.helpOpen && state.loaded;
  dom.pause.hidden = !showPause;
  dom.mobileControls.hidden = !(isTouch && state.started && !state.paused && !state.modalOpen && !state.indexOpen && !state.helpOpen);
  document.body.classList.toggle("is-walking", state.started && !state.paused && !state.modalOpen && !state.indexOpen && !state.helpOpen);
}

/* ==========================================================
   8. Minikarte und Benachrichtigungen
   ========================================================== */

function updateMinimap() {
  const canvas = dom.minimap;
  const ctx = canvas.getContext("2d");
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const cssWidth = 182;
  const cssHeight = 109;
  if (canvas.width !== Math.round(cssWidth * ratio)) {
    canvas.width = Math.round(cssWidth * ratio);
    canvas.height = Math.round(cssHeight * ratio);
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, cssWidth, cssHeight);

  const scale = Math.min((cssWidth - 14) / 27, (cssHeight - 12) / 15);
  const cx = cssWidth / 2;
  const cy = cssHeight / 2;
  const mapX = (x) => cx + x * scale;
  const mapY = (z) => cy + z * scale;

  ctx.fillStyle = "rgba(238,232,217,.10)";
  ctx.strokeStyle = "rgba(238,232,217,.42)";
  ctx.lineWidth = 1;
  ctx.fillRect(mapX(-13.5), mapY(-7.5), 27 * scale, 15 * scale);
  ctx.strokeRect(mapX(-13.5), mapY(-7.5), 27 * scale, 15 * scale);

  ctx.strokeStyle = "rgba(185,155,95,.18)";
  ctx.beginPath();
  ctx.moveTo(mapX(-10), mapY(0));
  ctx.lineTo(mapX(10), mapY(0));
  ctx.stroke();

  ARTWORKS.forEach((art, index) => {
    ctx.fillStyle = state.hovered === index ? "#d8c394" : "#e8e1d2";
    ctx.fillRect(mapX(art.x) - 2.5, mapY(art.wall === "north" ? -7.15 : 7.15) - 1, 5, 2);
  });

  const px = mapX(camera.position.x);
  const py = mapY(camera.position.z);
  const directionX = -Math.sin(yaw);
  const directionZ = -Math.cos(yaw);
  const angle = Math.atan2(directionZ, directionX);
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(angle);
  ctx.fillStyle = "#c7ab70";
  ctx.beginPath();
  ctx.moveTo(6, 0);
  ctx.lineTo(-4, -4);
  ctx.lineTo(-2, 0);
  ctx.lineTo(-4, 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  dom.toast.textContent = message;
  dom.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => dom.toast.classList.remove("is-visible"), 3800);
}

/* ==========================================================
   9. Ereignisse: Tastatur, Maus, Touch, Dialoge
   ========================================================== */

function bindEvents() {
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    if (state.modalOpen) fitArtworkImage();
    updateMinimap();
  });

  document.addEventListener("fullscreenchange", () => {
    if (state.modalOpen) {
      fitArtworkImage();
      window.requestAnimationFrame(fitArtworkImage);
    }
  });

  window.addEventListener("keydown", (event) => {
    if (state.modalOpen) {
      if (event.code === "ArrowLeft") stepArtwork(-1);
      if (event.code === "ArrowRight") stepArtwork(1);
      return;
    }
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(event.code)) event.preventDefault();
    keys[event.code] = true;

    if (event.code === "KeyE" && !event.repeat && state.started && !state.paused) openAimedArtwork();
    if (event.code === "KeyM" && !event.repeat && state.started && !state.modalOpen) {
      state.indexOpen ? closeIndex(true) : openIndex();
    }
    if (event.code === "Escape" && state.indexOpen) closeIndex(true);
  });

  window.addEventListener("keyup", (event) => { keys[event.code] = false; });
  window.addEventListener("blur", () => Object.keys(keys).forEach((key) => { keys[key] = false; }));

  document.addEventListener("pointerlockchange", () => {
    state.pointerLocked = document.pointerLockElement === dom.canvas;
    if (state.pointerLocked) {
      state.paused = false;
      state.pointerLockUnavailable = false;
      dom.intro.hidden = true;
    } else if (state.started && !state.modalOpen && !state.indexOpen && !state.helpOpen && state.loaded && !isTouch) {
      state.paused = true;
    }
    syncUI();
  });

  document.addEventListener("pointerlockerror", enableFreeLook);

  // KI-FIX: Bei aktiver Pointer-Lock-Steuerung die Mausbewegung auf die
  // Kamera übertragen. Ohne diesen Handler bleibt der Cursor zwar fixiert,
  // aber der Blick verändert sich nicht.
  document.addEventListener("mousemove", (event) => {
    if (!state.pointerLocked || state.paused || state.modalOpen || state.indexOpen || state.helpOpen) return;
    const sensitivity = 0.0022;
    yaw -= event.movementX * sensitivity;
    pitch -= event.movementY * sensitivity;
    pitch = THREE.MathUtils.clamp(pitch, -1.18, 1.18);
    updateCameraRotation();
  });

  dom.canvas.addEventListener("click", (event) => {
    if (!state.started || state.paused || state.modalOpen) return;
    if (state.pointerLocked) {
      if (state.hovered !== null) openArtwork(state.hovered);
    } else if (!isTouch && state.pointerLockUnavailable && lookDrag.distance < 7) {
      const rect = dom.canvas.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
      );
      const hit = raycastArtwork(ndc, 9);
      if (hit) openArtwork(hit.index);
    }
  });

  // Touch: Wischen zum Umsehen, Tippen zum Öffnen.
  dom.canvas.addEventListener("pointerdown", (event) => {
    if (!state.started || state.paused || state.modalOpen) return;
    if (event.pointerType === "mouse" && !state.pointerLockUnavailable) return;
    lookDrag.pointerId = event.pointerId;
    lookDrag.x = event.clientX;
    lookDrag.y = event.clientY;
    lookDrag.distance = 0;
    dom.canvas.setPointerCapture?.(event.pointerId);
  });

  dom.canvas.addEventListener("pointermove", (event) => {
    if (lookDrag.pointerId !== event.pointerId || state.paused) return;
    const dx = event.clientX - lookDrag.x;
    const dy = event.clientY - lookDrag.y;
    lookDrag.distance += Math.abs(dx) + Math.abs(dy);
    yaw -= dx * .0042;
    pitch -= dy * .0042;
    pitch = THREE.MathUtils.clamp(pitch, -1.18, 1.18);
    lookDrag.x = event.clientX;
    lookDrag.y = event.clientY;
    updateCameraRotation();
  });

  dom.canvas.addEventListener("pointerup", (event) => {
    if (lookDrag.pointerId !== event.pointerId) return;
    const wasTap = lookDrag.distance < 9;
    lookDrag.pointerId = null;
    if (wasTap && isTouch && state.started && !state.paused) {
      const rect = dom.canvas.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
      );
      const hit = raycastArtwork(ndc, 10);
      if (hit) openArtwork(hit.index);
    }
    window.setTimeout(() => { lookDrag.distance = 0; }, 0);
  });

  dom.canvas.addEventListener("pointercancel", () => { lookDrag.pointerId = null; });

  // Joystick mit Pointer Events.
  const moveJoystick = (event) => {
    const rect = dom.joystick.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    let dx = event.clientX - centerX;
    let dy = event.clientY - centerY;
    const max = rect.width * .32;
    const length = Math.hypot(dx, dy);
    if (length > max) {
      dx = dx / length * max;
      dy = dy / length * max;
    }
    joystick.x = dx / max;
    joystick.y = -dy / max;
    dom.joystickKnob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
  };

  dom.joystick.addEventListener("pointerdown", (event) => {
    joystick.pointerId = event.pointerId;
    dom.joystick.setPointerCapture(event.pointerId);
    moveJoystick(event);
  });
  dom.joystick.addEventListener("pointermove", (event) => {
    if (event.pointerId === joystick.pointerId) moveJoystick(event);
  });
  const releaseJoystick = (event) => {
    if (event.pointerId !== joystick.pointerId) return;
    joystick.pointerId = null;
    joystick.x = 0;
    joystick.y = 0;
    dom.joystickKnob.style.transform = "translate(-50%, -50%)";
  };
  dom.joystick.addEventListener("pointerup", releaseJoystick);
  dom.joystick.addEventListener("pointercancel", releaseJoystick);

  dom.start.addEventListener("click", requestWalk);
  dom.resume.addEventListener("click", requestWalk);
  $("#open-index").addEventListener("click", openIndex);
  $("#close-index").addEventListener("click", () => closeIndex(true));
  dom.indexBackdrop.addEventListener("click", () => closeIndex(true));
  $$("[data-open-index]").forEach((button) => button.addEventListener("click", openIndex));
  $("#open-help").addEventListener("click", openHelp);
  $("#close-help").addEventListener("click", closeHelp);
  $("#help-start").addEventListener("click", closeHelp);
  $("#mobile-interact").addEventListener("click", openAimedArtwork);

  $("#close-artwork").addEventListener("click", closeArtwork);
  $("#previous-artwork").addEventListener("click", () => stepArtwork(-1));
  $("#next-artwork").addEventListener("click", () => stepArtwork(1));
  dom.dialog.addEventListener("close", () => {
    state.modalOpen = false;
    // Nach dem Schließen direkt weitergehen – kein zusätzlicher Klick auf
    // „Weitergehen“ und keine stehenbleibende Pause. closeArtwork() hat die
    // Maussteuerung bereits innerhalb der auslösenden Nutzeraktion angefragt.
    if (state.started) state.paused = false;
    syncUI();
    window.requestAnimationFrame(fitArtworkImage);
  });
  dom.dialog.addEventListener("cancel", (event) => {
    // Escape ebenfalls über denselben Wiederaufnahmeweg führen.
    event.preventDefault();
    closeArtwork();
  });

  $("#help-dialog").addEventListener("close", () => {
    state.helpOpen = false;
    if (isTouch) state.paused = false;
    else if (state.started) state.paused = true;
    syncUI();
  });

  $("#fullscreen-image").addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) await dom.modalVisual.requestFullscreen();
      else await document.exitFullscreen();
    } catch {
      showToast("Der Browser hat die native Bild-Vollbildansicht blockiert.");
    }
  });
  dom.modalImage.addEventListener("dblclick", () => $("#fullscreen-image").click());
}

/* ==========================================================
   10. Render-Schleife und Start
   ========================================================== */

function animate() {
  const delta = Math.min(clock.getDelta(), .06);
  updatePlayer(delta);
  updateAim();

  const now = performance.now();
  if (now - lastMinimapUpdate > 90) {
    updateMinimap();
    lastMinimapUpdate = now;
  }
  renderer.render(scene, camera);
}

async function init() {
  try {
    initThree();
    buildRoom();
    buildArtworkIndex();
    bindEvents();
    updateCameraRotation();
    updateMinimap();
    renderer.setAnimationLoop(animate);

    await createAllArtworks();
    state.loaded = true;
    dom.start.disabled = false;
    dom.loadingBar.style.width = "100%";
    dom.loadingStatus.textContent = state.loadErrors.length
      ? `Rundgang bereit · ${state.loadErrors.length} Bild(er) mit Ersatztafel geladen`
      : "Alle acht Werke sind bereit.";

    window.setTimeout(() => {
      dom.loading.classList.add("is-complete");
      dom.intro.hidden = false;
      window.setTimeout(() => { dom.loading.hidden = true; }, 850);
    }, 350);

    if (state.loadErrors.length) {
      console.warn("Nicht geladene Bilder:", state.loadErrors);
    }
  } catch (error) {
    console.error(error);
    dom.loadingStatus.innerHTML = "Der 3D-Raum konnte nicht gestartet werden. <a href=\"galerie.html\" style=\"color:#d8c394\">Zur 2D-Galerie</a>";
    dom.loadingBar.style.background = "#a46f5e";
  }
}

init();