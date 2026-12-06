import { createWindow } from "./window-manager.js";
const imageFiles = [
	{
		name: "Propaganda",
		type: "folder",
		children:[
			{ name: "Blossomgate Propaganda.png", path: "images/company/blossomgate/Official_propaganda_for_Blossomgate.png", type: "image" },
		]
	},
	{ name: "Old Mesa.png", path: "images/documents/Mesa_Old.png", type: "image" },
	{ name: "Old Taiga.png", path: "images/documents/Forest_Old.png", type: "image" },
	{ name: "Old Mountains.png", path: "images/documents/Mountains_Old.png", type: "image" },
	{ name: "Old Dark Forest.png", path: "images/documents/Darkforest_Old.png", type: "image" },
	{ name: "Old Plains.png", path: "images/documents/Plains_Old.png", type: "image" },
	{ name: "Old Cherry Grove.png", path: "images/documents/Cherrygrove_Old.png", type: "image" },
	
	{ name: "Spawn Factory.png", path: "images/documents/New_newspawncity1.png", type: "image" },
	{ name: "Spawn Tower.png", path: "images/documents/New_newspawncity2.png", type: "image" },
	{ name: "Spawn Market.png", path: "images/documents/New_newspawncity3.png", type: "image" },
	{ name: "Spawn Arcade.png", path: "images/documents/New_newspawncity4.png", type: "image" },
	
	
	{ name: "Map V3.jpg", path: "images/documents/2026-06-21-14-15-57-ariadne68-minecraft-overworld-day.jpg", type: "image" },
	{ name: "New Spawn Map V2.png", path: "images/documents/newspawncity_map.png", type: "image" },

	{ name: "Anthem of Rakau.mp3", path: "audio/forest.mp3", type: "audio" }
];


const trashFiles = [
	{ name: "2026-05-09 18.33.42.png", path: "images/documents/2026-05-09_18.33.42.png" },
	{ name: "2026-05-23 06.49.02.png", path: "images/documents/2026-05-23_06.49.02.png" },
	{ name: "World Map.png", path: "images/documents/map.png"},
	//{ name: "New Spawn City.png", path: "images/documents/newspawncity.png", type: "image" },
	{ name: "New Spawn City.png", path: "images/documents/newspawncity2.png", type: "image" },
	
	{ name: "Map V2.png", path: "images/documents/Map_V2_Combo.png", type: "image" },
	//{ name: "Anthem of Rakau.mp3", path: "audio/forest.mp3", type: "audio" }
];


let documentsWindow = null;
let currentFolder = null;
function getIcon(file) {
	if (file.type === "audio") return "icons/audio.png";
	if (file.type === "folder") return "icons/folder.png";
	return "icons/image.png";
}

function renderFolder(folder) {

	currentFolder = folder;

	let filesHTML = "";

	for (const file of folder.children) {

		const safeFile = JSON.stringify({
			...file,
			type: file.type || "image"
		}).replace(/"/g, '&quot;');

		const icon = getIcon(file);

		filesHTML += `
			<div class="file ${file.type || ""}" onclick='window.openFile(${safeFile})'>
				<img src="${icon}">
				<div>${file.name}</div>
			</div>
		`;
	}

	return `<div class="file-grid">${filesHTML}</div>`;
}

function openDocuments(folderName = null, list = imageFiles) {

	let targetFolder = null;

	function search(name, items) {

		for (const item of items) {

			if (item.type === "folder") {

				if (item.name === name) {
					return item;
				}

				if (item.children) {
					const found = search(name, item.children);
					if (found) return found;
				}
			}
		}

		return null;
	}

	if (folderName) {
		targetFolder = search(folderName, list);
	}

	if (!targetFolder) {
		targetFolder = {
			name: "Documents",
			children: imageFiles
		};
	}

	currentFolder = targetFolder;

	const content = renderFolder(targetFolder);

	if (documentsWindow) {

		const body =
			documentsWindow.querySelector(".fake-window-body");

		if (body) body.innerHTML = content;

		const title = documentsWindow.querySelector(".title-text");
		if (title) title.textContent = targetFolder.name;

		return;
	}

	documentsWindow = createWindow(
		targetFolder.name,
		content,
		300
	);
}

window.openFolder = function(folder) {

	if (!folder.children) return;

	currentFolder = folder;

	const newContent = renderFolder(folder);

	if (!documentsWindow) return;

	const contentEl =
		documentsWindow.querySelector(".fake-window-body") ||
		documentsWindow.querySelector(".fake-dialog-body");

	if (contentEl) {
		contentEl.innerHTML = newContent;
	}

	const titleEl = documentsWindow.querySelector(".title-text");
	if (titleEl) {
		titleEl.textContent = folder.name;
	}
};

window.openFile = function (file) {

		if (file.type === "folder") {
			return window.openFolder(file);
		}

		if (file.type === "audio" || file.path?.endsWith(".mp3")) {
			return openAudioPlayer(file);
		}

		createWindow(
			"Image Viewer",
			`<img src="${file.path}" style="max-width:100%;">`,
			320
		);
	};

function openAudioPlayer(file) {

	const content = `
		<div class="audio-player">

			<div style="font-weight:bold;">${file.name}</div>

			<audio preload="auto" src="${file.path}"></audio>

			<button class="win-btn playBtn" style="
				width:40px;
				height:40px;
				display:flex;
				align-items:center;
				justify-content:center;
			">
				<img class="playIcon" src="icons/play.png">
			</button>

			<input class="timeline" type="range" min="0" value="0" step="0.1" style="width:100%;">

			<div class="timeLabel">0:00 / 0:00</div>

		</div>
	`;

	const win = createWindow("Audio Player", content, 340);

	const audio = win.querySelector("audio");
	const playBtn = win.querySelector(".playBtn");
	const timeline = win.querySelector(".timeline");
	const timeLabel = win.querySelector(".timeLabel");
	const playIcon = win.querySelector(".playIcon");

	const playSrc = "icons/play.png";
	const pauseSrc = "icons/pause.png";

	function format(t) {
		if (!isFinite(t)) return "0:00";
		const m = Math.floor(t / 60);
		const s = Math.floor(t % 60).toString().padStart(2, "0");
		return `${m}:${s}`;
	}

	audio.addEventListener("loadstart", () => {
		//console.log("[AudioPlayer] loadstart");
	});

	audio.addEventListener("timeupdate", () => {
		timeline.value = audio.currentTime;

		timeLabel.textContent =
			`${format(audio.currentTime)} / ${format(audio.duration)}`;
	});
	timeline.addEventListener("input", () => {
		audio.currentTime = timeline.value;
	});

	audio.addEventListener("canplay", () => {
		console.log("[AudioPlayer] canplay (ready to play)");
	});

	audio.addEventListener("error", (e) => {
		console.error("[AudioPlayer] AUDIO ERROR EVENT:", e);
		console.error("[AudioPlayer] audio.error object:", audio.error);
		console.error("[AudioPlayer] failed src:", audio.src);
	});
	audio.load();

	/* =========================
		 PLAY BUTTON
	========================= */

	playBtn.onclick = async () => {

		try {
			if (audio.paused) {

				const playPromise = audio.play();

				if (playPromise !== undefined) {
					await playPromise.catch(err => {
						console.warn("[AudioPlayer] play() failed:", err);
					});
				}

				playIcon.src = pauseSrc;

			} else {
				audio.pause();
				playIcon.src = playSrc;
			}

		} catch (e) {
			console.error("[AudioPlayer] play button exception:", e);
		}
	};
}

/* =========================
	 START MENU
========================= */

function openTrash() {

	let filesHTML = "";

	for (const file of trashFiles) {

		filesHTML += `
			<div class="file" onclick="window.openFile(${JSON.stringify(file).replace(/"/g, '&quot;')})">
				<img src="icons/image.png">
				<div>${file.name}</div>
			</div>
		`;
	}

	createWindow(
		"Trash",
		`
		<div class="file-grid">
			${filesHTML}
		</div>
		`,
		300
	);
}

window.addEventListener("windowclosed", (event) => {
	if (event.detail === documentsWindow) documentsWindow = null;
});

export { openDocuments, openTrash };