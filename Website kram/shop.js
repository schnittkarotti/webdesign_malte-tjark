/* ------------------------------------------------------------
   shop.js – Startseite: 3D-Modell laden, Farbvarianten, Bilder-Slider
   ------------------------------------------------------------ */

const viewer = document.querySelector("#keyboard");           // das 3D-Modell
const swatches = document.querySelectorAll(".swatch");         // die Farb-Buttons

if (!viewer) {
	console.error("3D-Viewer #keyboard wurde nicht gefunden");
}

/* ===== Teil 0: Modell laden =====
   Über einen Server (http://) wird die .glb-Datei normal geladen.
   Beim Öffnen per Doppelklick (file://) blockiert der Browser das, deshalb
   wird dann die eingebettete Version aus model-data.js verwendet. */
const MODEL_FILE = "Tjarksclickdingens.glb";

if (viewer && location.protocol === "file:") {
	const script = document.createElement("script");
	script.src = "model-data.js";
	const pfad = window.location.pathname;
	if (pfad.includes("index.html")) {
    	script.onload = () => { viewer.src = window.ALL_MODEL; };
  	} else if (pfad.includes("main.html")) {
    	script.onload = () => { viewer.src = window.MAIN_MODEL; };
  	} else if (pfad.includes("usb.html")) {
		script.onload = () => { viewer.src = window.USB_MODEL; };
  	} else if (pfad.includes("trackball.html")) {
		script.onload = () => { viewer.src = window.TRACKBALL_MODEL; };
	} else if (pfad.includes("battery.html")) {
		script.onload = () => { viewer.src = window.BATTERY_MODEL; };
	} else if (pfad.includes("handle.html")) {
		script.onload = () => { viewer.src = window.HANDLE_MODEL; };
	}
	script.onerror = () => console.error("model-data.js nicht gefunden");
	document.head.appendChild(script);
} else if (viewer) {
	viewer.src = MODEL_FILE;
}

if (viewer) {
	viewer.addEventListener("error", (e) => console.error("Modellfehler:", e.detail));
}

/* ===== Teil 1: Farbvarianten ===== */


/* Materialien im Modell, die in der Variantenfarbe leuchten sollen.
   "Rahmen" (das schwarze Gehäuse) bleibt bewusst unverändert. */
const COLOR_MATERIALS = ["Schrift", "tasten", "LED"];   // Hauptfarbe
const DARK_MATERIALS = ["tasten2"];                      // dunklere Variante der Farbe
const METALL_MATERIALS = ["Silver"];
const METALL_COLOR = "#A7A6A8"; // entspricht #A7A6A8FF (voll deckend)
const RED_CASE_COLOR = "#e60a1e";
const originalMetalColors = new Map();

function updateSliderImages(swatch) {
	const variant = swatch.dataset.sliderVariant;
	const names = ["Krop", "Handle", "Main", "Ball", "Batery"];
	document.querySelectorAll(".slider-track img").forEach((image, index) => {
		image.src = image.dataset[variant];
		image.alt = `${names[index] || `Bild ${index + 1}`} der ${swatch.textContent.trim()}-Variante`;
	});
}

/* Färbt das Modell und die Website in der gewählten Variante ein */
function applyVariant(swatch) {
	const mainColor = swatch.dataset.case;     // Hauptfarbe der roten Teile (3D-Modell)
	const darkColor = swatch.dataset.dark;     // dunklerer Ton (Material "tasten2")
	const accentColor = swatch.dataset.accent; // Akzentfarbe der ganzen Website
	const isRedVariant = mainColor === RED_CASE_COLOR;

	updateSliderImages(swatch);

	// 1) 3D-Modell: Materialien nach Namen umfärben
	if (viewer?.model) {
		for (const material of viewer.model.materials) {
			if (METALL_MATERIALS.includes(material.name)) {
				if (!originalMetalColors.has(material)) {
					originalMetalColors.set(
						material,
						Array.from(material.pbrMetallicRoughness.baseColorFactor)
					);
				}
				material.pbrMetallicRoughness.setBaseColorFactor(
					isRedVariant ? originalMetalColors.get(material) : METALL_COLOR
				);
			} else if (COLOR_MATERIALS.includes(material.name)) {
				material.pbrMetallicRoughness.setBaseColorFactor(mainColor);
			} else if (DARK_MATERIALS.includes(material.name)) {
				material.pbrMetallicRoughness.setBaseColorFactor(darkColor);
			}
		}
	}

	// 2) Website: CSS-Variable --accent ändern (wird in main.css überall genutzt)
	document.documentElement.style.setProperty("--accent", accentColor);

	// 3) Aktiven Button markieren (auch für Screenreader)
	swatches.forEach((button) => {
		const isActive = button === swatch;
		button.classList.toggle("is-active", isActive);
		button.setAttribute("aria-checked", String(isActive));
	});

	// 4) Auswahl merken, damit auch die anderen Seiten die Farbe übernehmen
	try {
		localStorage.setItem("accent", accentColor);
		localStorage.setItem("variant", String(Array.from(swatches).indexOf(swatch)));
	} catch (e) {
		/* localStorage nicht verfügbar – die Farbe gilt dann nur für diese Seite */
	}
}

/* Die zuletzt gewählte Variante (oder die erste) */
function currentSwatch() {
	let index = 0;
	try {
		index = Number(localStorage.getItem("variant")) || 0;
	} catch (e) {
		index = 0;
	}
	return swatches[index] || swatches[0];
}

swatches.forEach((button) => {
	button.addEventListener("click", () => applyVariant(button));
});

/* Modell-Farbe erst setzen, wenn das Modell fertig geladen ist */
if (viewer) {
	viewer.addEventListener("load", () => applyVariant(currentSwatch()));
}
if (viewer?.loaded) {
	applyVariant(currentSwatch());
} else if (viewer) {
	// Akzentfarbe sofort setzen, auch wenn das Modell noch lädt
	const selectedSwatch = currentSwatch();
	document.documentElement.style.setProperty("--accent", selectedSwatch.dataset.accent);
	updateSliderImages(selectedSwatch);
	swatches.forEach((button) => {
		const isActive = button === selectedSwatch;
		button.classList.toggle("is-active", isActive);
		button.setAttribute("aria-checked", String(isActive));
	});
}


/* ===== Teil 2: Bilder-Slider ===== */

const track = document.querySelector(".slider-track");
const prevButton = document.querySelector(".slider-prev");
const nextButton = document.querySelector(".slider-next");

/* Ein Klick scrollt genau ein Bild inklusive Abstand */
function scrollSlider(direction) {
	if (!track) return;
	const firstSlide = track.querySelector("li");
	if (!firstSlide) return;

	const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
	const step = firstSlide.getBoundingClientRect().width + gap;
	track.scrollBy({ left: direction * step, behavior: "smooth" });
}

prevButton?.addEventListener("click", () => scrollSlider(-1));
nextButton?.addEventListener("click", () => scrollSlider(1));


/* ===== Teil 3: Animation per Knopfdruck in zwei Schritten abspielen =====
   Klick 1: Animation läuft bis Frame 50 und bleibt stehen.
   Klick 2: Animation läuft von Frame 50 bis zum Ende (Frame 88).
   Klick 3: beginnt wieder von vorne. */

const ANIMATION_NAME = "Klick";   // Name der Animation in der .glb (siehe viewer.availableAnimations)
const FPS = 24;                   // Bilder pro Sekunde (wie in Blender eingestellt)
const START_FRAME = 15;           // erster Keyframe der Animation in Blender
const STOPS = [50, 88];           // Frames, bei denen die Animation anhält
const LABELS = ["Schriftfläche Öffnen", "Schriftfläche schließen", "Schriftfläche Öffnen"]; // Beschriftung des Knopfs in den drei Schritten

const playButton = document.querySelector("#play-animation");
let step = 0;                     // welcher Abschnitt kommt als Nächstes
let running = false;

function setStepLabel() {
	if (playButton) playButton.textContent = LABELS[step];
}

/* Abschnitt beendet: Animation anhalten und Knopf wieder freigeben */
function finishStep() {
	if (!running) return;
	running = false;
	viewer.pause();
	step = (step + 1) % STOPS.length;
	if (step === 0) {
		setStepLabel();
		if (playButton) playButton.textContent = LABELS[2];
	} else {
		setStepLabel();
	}
	if (playButton) playButton.disabled = false;
}

/* Prüft laufend, ob der Stopp-Frame erreicht ist */
function watchStop(targetTime) {
	if (!running) return;
	if (viewer.currentTime >= targetTime - 0.02) {
		viewer.currentTime = targetTime;
		finishStep();
		return;
	}
	requestAnimationFrame(() => watchStop(targetTime));
}

if (playButton && viewer) playButton.addEventListener("click", () => {
	if (running) return;
	running = true;
	playButton.disabled = true;

	// Startpunkt: Anfang bzw. der Frame, an dem der letzte Abschnitt anhielt
	const startFrame = step === 0 ? START_FRAME : STOPS[step - 1];

	viewer.animationName = ANIMATION_NAME;
	viewer.play({ repetitions: 1 });
	viewer.currentTime = startFrame / FPS;

	watchStop(STOPS[step] / FPS);
});

/* Falls die Animation am Ende von selbst stoppt */
if (viewer) viewer.addEventListener("finished", finishStep);

setStepLabel();
