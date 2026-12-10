/* Gespeicherte Akzentfarbe (Farbvariante aus dem Shop) auf jeder Seite wieder anwenden */
(function () {
  try {
    const accent = localStorage.getItem("accent");
    if (accent) {
      document.documentElement.style.setProperty("--accent", accent);
    }
  } catch (e) {
    /* localStorage nicht verfügbar – Standardfarbe aus main.css bleibt */
  }
})();

class MyHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
    <header>
	
		

		<div class="logo">

		<img src="img/Bild.png" alt="Logo">
		
		<h1 style: center>
		Cyberdeck-shop
		</h1>
		<h3>
		A shop for Nerd and Geek stuff
		</h3>
	</div>
	<nav aria-label="Hauptnavigation">
		<ul id="nav-links">
			<li><a href="index.html">Startseite</a></li>
			<li><a href="kontakt.html">Kontakt und Impressum</a></li>
		</ul>
	</nav>
    </header>
    `;
  }
}

class MyFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
    	<footer class="site-footer">
		<div class="footer-content">
			<section>
				<h2>Schreinerei Meier</h2>
				<p>Musterstraße 12<br>12345 Holzhausen</p>
			</section>
			<section>
				<h2>Kontakt</h2>
				<p>Telefon: <a href="tel:+49305550123">030 555 01 23</a><br>
				E-Mail: <a href="mailto:info@schreinerei-meier.example">info@schreinerei-meier.example</a></p>
			</section>
			<section>
				<h2>Öffnungszeiten</h2>
				<p>Montag–Freitag: 9–18 Uhr<br>Samstag: 10–14 Uhr</p>
				<p><a href="kontakt.html">Kontakt und Impressum</a></p>
			</section>
		</div>
		<a href="https://open.spotify.com/intl-de/track/01ocASTlqQlmSqK2G7tbeE?si=e4ad6c2d73ab4a55" class="footer-note"> Quellen</a>
		<p class="footer-copyright">&copy; 2026 Schreinerei Meier</p>
	</footer>
    `;
  }
}

class MySidenav extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
    <button class="sidenav-toggle" type="button" aria-expanded="false" aria-controls="side-navigation" aria-label="Seitennavigation öffnen">
	<span aria-hidden="true">›</span>
    </button>

    <div class="sidenav">
	<nav id="side-navigation" aria-label="Seitennavigation">
		<a href="index.html">Startseite</a>
  		<a href="usb.html">Scrolling-Modul</a>
  		<a href="handle.html">Handle-Modul</a>
  		<a href="main.html">Main-Modul</a>
		<a href="trackball.html">Trackball-Modul</a>
  		<a href="battery.html">Battery-Modul</a>
	</nav>
    </div>
    `;
  }
}

class MyNavbarScript extends HTMLElement {
  connectedCallback() {
		const sidenav = document.querySelector(".sidenav");
		const sidenavToggle = document.querySelector(".sidenav-toggle");

		if (!sidenav || !sidenavToggle) return;

		sidenavToggle.addEventListener("click", () => {
			const isOpen = sidenav.classList.toggle("is-open");
			sidenavToggle.classList.toggle("is-open", isOpen);
			sidenavToggle.setAttribute("aria-expanded", String(isOpen));
			sidenavToggle.setAttribute("aria-label", isOpen ? "Seitennavigation schließen" : "Seitennavigation öffnen");
		});
  }
}

class Slider extends HTMLElement {
	connectedCallback() {
	this.innerHTML = `
	<section class="slider" aria-label="Bildergalerie">
			<button type="button" class="slider-btn slider-prev" aria-label="Vorheriges Bild">&#8249;</button>

			<ul class="slider-track" tabindex="0">
				<li><img src="img/IMG-20240919-WA0012.jpeg" data-part="Krop" data-rot="img/IMG-20240919-WA0012.jpeg" data-blau="img/IMG-20240919-WA0012.jpeg" data-gruen="img/IMG-20240919-WA0012.jpeg" alt="Krop der roten Variante"></a></li>
				<li><a href="usb.html"><img src="img/Krop_red.png" data-part="Krop" data-rot="img/Krop_red.png" data-blau="img/Krop_blue.png" data-gruen="img/Krop_green.png" alt="Krop der roten Variante"></a></li>
				<li><a href="handle.html"><img src="img/Handle_red.png" data-part="Handle" data-rot="img/Handle_red.png" data-blau="img/Handle_blue.png" data-gruen="img/Handle_green.png" alt="Handle der roten Variante"></a></li>
				<li><a href="main.html"><img src="img/Main_red.png" data-part="Main" data-rot="img/Main_red.png" data-blau="img/Main_blue.png" data-gruen="img/Main_green.png" alt="Main der roten Variante"></a></li>
				<li><a href="trackball.html"><img src="img/ball_red.png" data-part="Ball" data-rot="img/ball_red.png" data-blau="img/ball_blue.png" data-gruen="img/ball_green.png" alt="Ball der roten Variante"></a></li>
				<li><a href="battery.html"><img src="img/Batery_red.png" data-part="Batery" data-rot="img/Batery_red.png" data-blau="img/Batery_blue.png" data-gruen="img/Batery_green.png" alt="Batery der roten Variante"></a></li>
				<li><img src="img/IMG-20240919-WA0012.jpeg" data-part="Krop" data-rot="img/IMG-20240919-WA0012.jpeg" data-blau="img/IMG-20240919-WA0012.jpeg" data-gruen="img/IMG-20240919-WA0012.jpeg" alt="Krop der roten Variante"></a></li>
			</ul>

			<button type="button" class="slider-btn slider-next" aria-label="Nächstes Bild">&#8250;</button>
		</section>
	`;
	}
}


customElements.define('my-header', MyHeader);
customElements.define('my-footer', MyFooter);
customElements.define('my-sidenav', MySidenav);
customElements.define('my-navbar-script', MyNavbarScript);
customElements.define('my-slider', Slider);
