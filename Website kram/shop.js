const viewer = document.querySelector("#keyboard");
const swatches = document.querySelectorAll(".swatch");

if (viewer) {
	const modelFile = viewer.getAttribute("src") || "Tjarksclickdingens.glb";
	if (location.protocol !== "file:") {
		viewer.src = modelFile;
	}
}

function updateSliderImages(swatch) {
	if (!swatch) return;
	const variant = swatch.dataset.sliderVariant;
	document.querySelectorAll(".slider-track img").forEach((image) => {
		if (image.dataset[variant]) image.src = image.dataset[variant];
		if (image.dataset.part) {
			image.alt = `${image.dataset.part} der ${swatch.textContent.trim()}-Variante`;
		}
	});
}

function applyVariant(swatch) {
	if (!swatch) return;
	const mainColor = swatch.dataset.case;
	const darkColor = swatch.dataset.dark;
	const accentColor = swatch.dataset.accent;

	updateSliderImages(swatch);
	document.documentElement.style.setProperty("--accent", accentColor);

	if (viewer && viewer.model) {
		for (const material of viewer.model.materials) {
			if (["Schrift", "tasten", "LED"].includes(material.name)) {
				material.pbrMetallicRoughness.setBaseColorFactor(mainColor);
			} else if (material.name === "tasten2") {
				material.pbrMetallicRoughness.setBaseColorFactor(darkColor);
			}
		}
	}

	swatches.forEach((button) => {
		const active = button === swatch;
		button.classList.toggle("is-active", active);
		button.setAttribute("aria-checked", String(active));
	});

	try {
		localStorage.setItem("accent", accentColor);
		localStorage.setItem("variant", String(Array.from(swatches).indexOf(swatch)));
	} catch (error) {}
}

let selectedIndex = 0;
try {
	selectedIndex = Number(localStorage.getItem("variant")) || 0;
} catch (error) {}
const selectedSwatch = swatches[selectedIndex] || swatches[0];

swatches.forEach((button) => {
	button.addEventListener("click", () => applyVariant(button));
});

if (selectedSwatch) {
	document.documentElement.style.setProperty("--accent", selectedSwatch.dataset.accent);
	updateSliderImages(selectedSwatch);
	swatches.forEach((button) => {
		const active = button === selectedSwatch;
		button.classList.toggle("is-active", active);
		button.setAttribute("aria-checked", String(active));
	});
}

if (viewer) {
	viewer.addEventListener("load", () => applyVariant(selectedSwatch));
	if (viewer.loaded) applyVariant(selectedSwatch);
}

const track = document.querySelector(".slider-track");
const prevButton = document.querySelector(".slider-prev");
const nextButton = document.querySelector(".slider-next");

function scrollSlider(direction) {
	if (!track) return;
	const slide = track.querySelector("li");
	const gap = parseFloat(getComputedStyle(track).gap) || 0;
	const fallbackStep = track.clientWidth * 0.6;
	track.scrollBy({
		left: direction * (slide ? slide.getBoundingClientRect().width + gap : fallbackStep),
		behavior: "smooth"
	});
}

if (prevButton) prevButton.addEventListener("click", () => scrollSlider(-1));
if (nextButton) nextButton.addEventListener("click", () => scrollSlider(1));
