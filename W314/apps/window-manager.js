const taskButtonsContainer = document.querySelector(".task-buttons-container");
const windowTaskMap = new WeakMap();
const windowLayer = document.getElementById("windowLayer");

let topZ = 1000;

function bringToFront(el) {
	el.style.zIndex = ++topZ;
}

/* =========================
	 DRAG SYSTEM
========================= */

let dragTarget = null;
let dragOffsetX = 0;
let dragOffsetY = 0;
let activeHandle = null;

function unmaximize(win, clientX, clientY) {

	if (win.dataset.maximized !== "1") return;

	const old = JSON.parse(win.dataset.old || "{}");
	const rect = win.getBoundingClientRect();

	win.dataset.maximized = "0";

	win.style.left = old.left || rect.left + "px";
	win.style.top = old.top || rect.top + "px";
	win.style.width = old.width || "390px";
	win.style.height = "";

	const newRect = win.getBoundingClientRect();

	dragOffsetX = clientX - newRect.left;
	dragOffsetY = clientY - newRect.top;
}

function makeDraggable(win, handleSelector) {

	const handle = win.querySelector(handleSelector);
	if (!handle) return;

	handle.style.cursor = "grab";

	handle.addEventListener("mousedown", (e) => {

		if (e.target.closest(".win-btn")) return;

		e.preventDefault();

		dragTarget = win;
		activeHandle = handle;

		bringToFront(win);

		const rect = win.getBoundingClientRect();

		if (win.dataset.maximized === "1") {
			unmaximize(win, e.clientX, e.clientY);
		} else {
			dragOffsetX = e.clientX - rect.left;
			dragOffsetY = e.clientY - rect.top;
		}

		handle.style.cursor = "grabbing";
	});
}

document.addEventListener("mousemove", (e) => {

	if (!dragTarget) return;

	dragTarget.style.left = `${e.clientX - dragOffsetX}px`;
	dragTarget.style.top = `${e.clientY - dragOffsetY}px`;
});

document.addEventListener("mouseup", () => {

	if (activeHandle) {
		activeHandle.style.cursor = "grab";
	}

	dragTarget = null;
	activeHandle = null;
});

/* =========================
	 WINDOW CREATION
========================= */

function createWindow(title, content, x = 120, y = 80, width = 390) {

	const win = document.createElement("div");

	win.className = "fake-window";

	win.style.left = x + "px";
	win.style.top = y + "px";
	win.style.width = width + "px";

	bringToFront(win);

	win.innerHTML = `
		<div class="fake-window-titlebar window-titlebar">

			<span class="title-text">${title}</span>

			<div class="window-controls">
				<button type="button" class="win-btn minimize">_</button>
				<button type="button" class="win-btn maximize">□</button>
				<button type="button" class="win-btn close">×</button>
			</div>
		</div>

		<div class="fake-window-body">
			${content}
		</div>
	`;

	if (title === "Image Viewer") {
		win.classList.add("image-viewer");
	}

	win.querySelector(".close").onclick = () => {
		window.dispatchEvent(new CustomEvent("windowclosed", { detail: win }));
		win.remove();

		const taskBtn = windowTaskMap.get(win);
		if (taskBtn) taskBtn.remove();
	};

	win.querySelector(".minimize").onclick = () => {
		win.style.display = "none";
		win.dataset.minimized = "1";
	};

	win.querySelector(".maximize").onclick = () => {

		const isMax = win.dataset.maximized === "1";

		if (!isMax) {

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

		} else {

			win.dataset.maximized = "0";

			const old = JSON.parse(win.dataset.old || "{}");

			win.style.left = old.left || "120px";
			win.style.top = old.top || "80px";
			win.style.width = old.width || "390px";
			win.style.height = "";
		}
	};

	win.addEventListener("mousedown", () => {
		bringToFront(win);
	});

	windowLayer.appendChild(win);
	createTaskButton(win, title);

	makeDraggable(win, ".window-titlebar");


	return win;
}

window.createWindow = createWindow;
window.bringToFront = bringToFront;
window.windowTaskMap = windowTaskMap;

function createTaskButton(win, title) {
	if (!taskButtonsContainer) return;

	const wrapper = document.createElement("div");
	wrapper.className = "task-buttons";

	const btn = document.createElement("div");
	btn.className = "task-button";
	btn.textContent = title;

	btn.onclick = () => {
		if (win.style.display === "none") {
			win.style.display = "";
			win.dataset.minimized = "0";
			bringToFront(win);
		} else {
			win.style.display = "none";
			win.dataset.minimized = "1";
		}
	};

	wrapper.appendChild(btn);
	taskButtonsContainer.appendChild(wrapper);

	windowTaskMap.set(win, wrapper);
}


/* =========================
	 FILE SYSTEM
========================= */


export { createWindow, bringToFront, windowTaskMap, makeDraggable };
