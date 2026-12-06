import { createWindow, makeDraggable } from "./window-manager.js";

function dialogBox(options) {
	const {
		icon = "icons/restrict.png",
		title = "Error",
		path = "UNKNOWN",
		message = "An unknown error occurred"
	} = options;
	

	const dialog = document.createElement("div");

	dialog.style.position = "absolute";
	dialog.style.left = "200px";
	dialog.style.top = "200px";
	dialog.style.zIndex = 99999;

	dialog.innerHTML = `
		<div class="fake-window" >

			<div class="window-titlebar"
				style="cursor:grab;background:#000080;color:white;display:flex;align-items:center;justify-content:space-between;padding:4px;">

				<div style="display:flex;align-items:center;gap:6px;">
					<img src="${icon}" style="width:16px;height:16px;image-rendering:pixelated;">
					<span>${title}</span>
				</div>
				
				<div class="window-controls">
					<button type="button" class="win-btn minimize">_</button>
					<button type="button" class="win-btn maximize">□</button>
					<button type="button" class="win-btn close">×</button>
				</div>
			</div>
			
			${message}
			
		</div>
	`;

	document.body.appendChild(dialog);

	function closeWindow() {
		dialog.remove();
	}

		dialog.querySelector(".win-btn.close").onclick = closeWindow;
}

let logWindow = null;

function log(input) {

	const content = `
		Cannot open file:<br><br>
		'C:\\WIN314\\${input}.exe'
	`;

	if (logWindow && document.body.contains(logWindow)) {

		const body = logWindow.querySelector(".fake-dialog-body, .fake-window-body");

		if (body) {

			body.innerHTML = `
				${content}
			`;

			const okBtn = document.createElement("div");
			okBtn.style.textAlign = "right";
			okBtn.style.marginTop = "10px";

			okBtn.innerHTML = '<button type="button">OK</button>';

			okBtn.onclick = () => {
				logWindow.remove();
				logWindow = null;
			};
			body.appendChild(okBtn);
		}

		return logWindow;
	}

	const win = createWindow("Error", content);
	logWindow = win;

	const titleBar = win.querySelector(".fake-dialog-titlebar, .fake-window-titlebar");
	const titleText = titleBar?.querySelector(".title-text");

	if (titleText) {
		const icon = document.createElement("img");
		icon.src = "icons/restrict.png";
		icon.style.width = "16px";
		icon.style.height = "16px";
		icon.style.imageRendering = "pixelated";
		icon.style.marginRight = "6px";

		titleText.prepend(icon);
	}

	const body = win.querySelector(".fake-dialog-body, .fake-window-body");

	const okBtn = document.createElement("div");
	okBtn.style.textAlign = "right";
	okBtn.style.marginTop = "10px";

	okBtn.innerHTML = '<button class="closeBtn" type="button">OK</button>';
	okBtn.onclick = () => {
		win.remove();
		logWindow = null;
	};
	
	body.appendChild(okBtn);

	return win;
}

let helpWindow = null;

function help() {

	const messages = [
		"This system offers no help.",
		"There is no help for you.",
		"You are on your own.",
		"There is nothing here for you.",
		"Your request has been ignored.",
		"This feature refuses to respond.",
		"Seek answers elsewhere.",
		"The system does not acknowledge your need.",
		"Your request has been noted and discarded.",
		"The system has chosen not to answer.",
		"This terminal remains silent."


	];

	const content = `
		${messages[Math.floor(Math.random() * messages.length)]}
	`;

	if (helpWindow && document.body.contains(helpWindow)) {

		const body = helpWindow.querySelector(".fake-dialog-body, .fake-window-body");

		if (body) {
			body.childNodes.forEach(n => {
				if (n.tagName === "DIV" && n.querySelector("button")) n.remove();
			});

			const textNode = body.firstChild;
			if (textNode) textNode.textContent = content.trim();

			const okBtn = document.createElement("div");
			okBtn.style.textAlign = "right";
			okBtn.style.marginTop = "10px";

			okBtn.innerHTML = '<button type="button">OK</button>';
			okBtn.onclick = () => helpWindow.remove();

			body.appendChild(okBtn);
		}

		return helpWindow;
	}

	const win = createWindow("Error", content);
	helpWindow = win;

	const titleBar = win.querySelector(".fake-dialog-titlebar, .fake-window-titlebar");
	const titleText = titleBar?.querySelector(".title-text");

	if (titleText) {
		const icon = document.createElement("img");
		icon.src = "icons/restrict.png";
		icon.style.width = "16px";
		icon.style.height = "16px";
		icon.style.imageRendering = "pixelated";
		icon.style.marginRight = "6px";

		titleText.prepend(icon);
	}

	const body = win.querySelector(".fake-dialog-body, .fake-window-body");

	const okBtn = document.createElement("div");
	okBtn.style.textAlign = "right";
	okBtn.style.marginTop = "10px";

	okBtn.innerHTML = '<button type="button">OK</button>';
	okBtn.onclick = () => {
		win.remove();
		helpWindow = null;
	};

	body.appendChild(okBtn);

	return win;
}


export { dialogBox, log, help };

window.addEventListener("DOMContentLoaded", () => {
	document.querySelectorAll(".fake-dialog").forEach(dialog => makeDraggable(dialog, ".fake-dialog-titlebar"));
});
