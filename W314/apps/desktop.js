import { openMinecraft } from "./minecraft.js";
import { openMinesweeper, openTetris, startGlitchScreen } from "./games.js";
import { settings } from "./settings.js";

function initializeDesktop(handlers) {
	const { openDocuments, openTrash, openInternet, log, help, shutdown, openLink } = handlers;
const desktop = [
	{ 
		name: "My Computer", 
		icon: "icons/computer.png",
		onClick: () => settings()
	},
	{ 
		name: "Minecraft", 
		icon: "icons/minecraft.png",
		onClick: () => openMinecraft()
	},
	{ 
		name: "Discord", 
		icon: "icons/discord.png",
		onClick: () => openLink("https://discord.gg/ZAJxUUKMVm")
	},
	{
		name: "Documents", 
		icon: "icons/documents.png",
		onClick: () => openDocuments()
	},
	{
		name: "OverNet", 
		icon: "icons/IE.png",
		onClick: () => openInternet()
	},
	{ 
		name: "Trash Can", 
		icon: "icons/trash.png",
		onClick: () => openTrash()
	},
];

const startMenuData = [
	{
		name: "Programs",
		icon: "icons/programs.png",
		children: [
			{
				name: "Accessories",
				icon: "icons/folder.png",
				children: [
					{ name: "Paint", icon: "icons/missing.png", onClick: () => log("Paint")},
					{ name: "Notepad", icon: "icons/notepad.png", onClick: () => log("Notepad")},
					{ name: "Calculator", icon: "icons/missing.png", onClick: () => log("Calculator")},
					{
						name: "Overworld Network", 
						icon: "icons/IE.png",
						onClick: () => openInternet()
					},
				]
			},
			{
				name: "Games",
				icon: "icons/games.png",
				children: [
					{ name: "Minecraft", icon: "icons/minecraft.png", onClick: () => openMinecraft()},
					{ name: "Kogama", icon: "icons/kogama.png", onClick: () => openMinecraft()},
					{ name: "Polybius", icon: "icons/w2k_wmp_54.png", onClick: () => startGlitchScreen()},
					{ name: "MineSweeper", icon: "icons/sweeper.png", onClick: () => openMinesweeper()},
					{ name: "Tetris", icon: "icons/tetris.png", onClick: () => openTetris()}
				]
			}
		]
	},
	{
		name: "Documents",
		icon: "icons/documents.png",
		onClick: () => openDocuments()
	},
	{ 
		name: "Settings", 
		icon: "icons/settings.png",
		onClick: () => settings()
	},
	{ 
		name: "Find", 
		icon: "icons/find.png",
		onClick: () => log("Find")
	},
	{ 
		name: "Help", 
		icon: "icons/help.png",
		onClick: () => help()
	},
	{ 
		name: "Run...", 
		icon: "icons/run.png",
		onClick: () => log("Run")
	},
	{ 
		name: "Shut Down...", 
		icon: "icons/shutdown.png",
		onClick: () => shutdown()
	}
];


function createDesktopIcons() {
	const desktopEl = document.querySelector(".desktop");
	if (!desktopEl) return;

	const iconLayer = document.createElement("div");
	iconLayer.className = "desktop-icons";

	desktop.forEach(item => {

		const icon = document.createElement("div");
		icon.className = "desktop-icon";

		icon.innerHTML = `
			<div class="desktop-icon-img"
				style="background-image:url('${item.icon}')"></div>
			<div class="desktop-icon-label">${item.name}</div>
		`;

		icon.onclick = (e) => {
			e.stopPropagation();
			if (item.onClick) item.onClick();
		};

		iconLayer.appendChild(icon);
	});

	desktopEl.appendChild(iconLayer);
}


function createMenu(items) {

	const container = document.createElement("div");

	items.forEach(item => {

		const itemEl = document.createElement("div");
		itemEl.className = "start-item";

		const hasChildren =
			Array.isArray(item.children) &&
			item.children.length > 0;

		const left = document.createElement("div");
		left.className = "start-item-left";

		const icon = document.createElement("div");
		icon.className = "start-item-icon";

		if (item.icon) {
			icon.style.backgroundImage =
				`url("${item.icon}")`;
		}

		const label = document.createElement("span");
		label.textContent = item.name;

		left.appendChild(icon);
		left.appendChild(label);

		itemEl.appendChild(left);

		if (item.onClick) {

			itemEl.onclick = (e) => {
				e.stopPropagation();
				item.onClick();
			};
		}

		if (hasChildren) {

			const arrow = document.createElement("span");
			arrow.className = "start-item-arrow";
			arrow.textContent = "▶";

			itemEl.appendChild(arrow);

			const submenu = createMenu(item.children);
			submenu.classList.add("submenu");

			itemEl.appendChild(submenu);
		}

		container.appendChild(itemEl);
	});

	return container;
}


	const startMenuContent = document.getElementById("startMenuContent");
	const startButton = document.getElementById("startButton");
	const startMenu = document.getElementById("startMenu");
	startMenuContent.appendChild(createMenu(startMenuData));
	startButton.addEventListener("click", () => startMenu.classList.toggle("active"));
	document.addEventListener("click", (e) => {
		if (!startMenu.contains(e.target) && !startButton.contains(e.target)) startMenu.classList.remove("active");
	});
	window.addEventListener("DOMContentLoaded", createDesktopIcons);
}

export { initializeDesktop };