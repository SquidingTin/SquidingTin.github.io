import { pages } from "./pages.js";

function openInternet(createWindow, initialPage = "home", maximized = false) {

		let history = ["home"];
		let index = 0;

		const content = `
			<div class="browser">

				<div class="browser-toolbar">
					<button class="backBtn">←</button>
					<button class="forwardBtn">→</button>
					<button class="homeBtn">⌂</button>

					<input class="addressBar" value="home" />

					<button class="goBtn">Go</button>
				</div>

				<div class="browser-body"></div>

			</div>
		`;

		const size = 800;
		const win = createWindow("OverNet", content, 200, 120, size, size);
		win.style.height = "600px";

		// -----------------------------
		// AUTO MAXIMIZE
		// -----------------------------
		if (maximized) {

			win.dataset.maximized = "1";

			win.dataset.old = JSON.stringify({
				left: win.style.left,
				top: win.style.top,
				width: win.style.width
			});

			win.style.left = "0px";
			win.style.top = "0px";
			win.style.width = "100%";
			win.style.height = "97%";
		}

		const body = win.querySelector(".browser-body");

		const backBtn = win.querySelector(".backBtn");
		const forwardBtn = win.querySelector(".forwardBtn");
		const homeBtn = win.querySelector(".homeBtn");
		const goBtn = win.querySelector(".goBtn");
		const addressBar = win.querySelector(".addressBar");

		// -----------------------------
		// RENDER
		// -----------------------------
		function render(pageKey) {

			body.innerHTML = "";

			const scale = win.dataset.maximized === "1" ? 1 : 0.9;

			const iframe = document.createElement("iframe");

			iframe.style.width = "100%";
			iframe.style.height = "100%";
			iframe.style.border = "none";

			iframe.src = pages[pageKey] || pages["404"];

			iframe.addEventListener("load", () => {
				const pageDocument = iframe.contentDocument;
				const pageBody = pageDocument?.body;
				if (pageDocument && pageBody) {
					const iframeDefaults = pageDocument.createElement("style");
					iframeDefaults.textContent = `
						html, body {
							margin: 0;
							padding: 0;
							width: 100%;
							height: 100%;
						}
					`;
					pageDocument.head.prepend(iframeDefaults);

					pageBody.style.transformOrigin = "top left";
					pageBody.style.transform = `scale(${scale})`;
				}
			});

			body.appendChild(iframe);
		}

		// -----------------------------
		// LOAD
		// -----------------------------
		function load(page) {
			if (!pages[page]) {
				page = "404";
			}

			history = history.slice(0, index + 1);
			history.push(page);
			index++;

			addressBar.value = page;
			render(page);
		}
		
		function loadEmailImages(email) {
			email.querySelectorAll("img[data-src]").forEach(img => {
				img.src = img.dataset.src;
				img.removeAttribute("data-src");
			});
		}
		// -----------------------------
		// NAV
		// -----------------------------
		backBtn.onclick = () => {
			if (index > 0) {
				index--;
				addressBar.value = history[index];
				render(history[index]);
			}
		};

		forwardBtn.onclick = () => {
			if (index < history.length - 1) {
				index++;
				addressBar.value = history[index];
				render(history[index]);
			}
		};

		homeBtn.onclick = () => load("home");
		goBtn.onclick = () => load(addressBar.value.trim());

		addressBar.addEventListener("keydown", (e) => {
			if (e.key === "Enter") {
				load(addressBar.value.trim());
			}
		});


		// -----------------------------
		// HASH ROUTING
		// -----------------------------
		function loadFromHash() {

			let hash = window.location.hash.replace("#", "").trim();

			// -------------------------
			// HANDLE open- PREFIX
			// -------------------------
			if (hash.startsWith("open-")) {

				hash = hash.substring(5);

				// replace URL so open- is "consumed"
				window.location.hash = hash;
			}

			// -------------------------
			// NORMAL PAGE ROUTING
			// -------------------------
			if (hash && pages[hash]) {
				history = [hash];
				index = 0;
				addressBar.value = hash;
				render(hash);
			} else {
				history = ["home"];
				index = 0;
				addressBar.value = "home";
				render("home");
			}
		}

		window.addEventListener("hashchange", loadFromHash);

		loadFromHash();
	}

export { openInternet };
