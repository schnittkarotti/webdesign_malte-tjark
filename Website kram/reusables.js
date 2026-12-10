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
		const navToggle = document.querySelector(".nav-toggle");
		const navLinks = document.querySelector("#nav-links");

		const sidenav = document.querySelector(".sidenav");
		const sidenavToggle = document.querySelector(".sidenav-toggle");

		sidenavToggle.addEventListener("click", () => {
			const isOpen = sidenav.classList.toggle("is-open");
			sidenavToggle.classList.toggle("is-open", isOpen);
			sidenavToggle.setAttribute("aria-expanded", String(isOpen));
			sidenavToggle.setAttribute("aria-label", isOpen ? "Seitennavigation schließen" : "Seitennavigation öffnen");
		});
  }
}


customElements.define('my-header', MyHeader);
customElements.define('my-footer', MyFooter);
customElements.define('my-sidenav', MySidenav);
customElements.define('my-navbar-script', MyNavbarScript);
