import { openMinecraft } from "./minecraft.js";
import { openMinesweeper, openTetris, startGlitchScreen } from "./games.js";
import { settings } from "./settings.js";
import { openInternet } from "./internet.js";
import { createWindow } from "./window-manager.js";
import { openDocuments, openTrash } from "./file-system.js";
import { initializeDesktop } from "./desktop.js";
import { log, help } from "./fake-dialogs.js";

(function () {
	function handleStartupHash() {
		const hash = window.location.hash.replace("#", "").trim();
		if (hash.startsWith("open-")) openInternet(createWindow, hash.substring(5), true);
	}
	function shutdown() { window.close(); }
	function openLink(input) { window.open(input, "_blank"); }
	initializeDesktop({
		openDocuments,
		openTrash,
		openInternet: () => openInternet(createWindow),
		log,
		help,
		shutdown,
		openLink
	});
	handleStartupHash();
})();