document.querySelectorAll('input[name="mail"]').forEach(function(input) {
        input.addEventListener("change", function() {
            if (input.id === "none") return;

            const panel = document.querySelector(
                ".viewer-panel." + input.id
            );

            if (!panel) return;

            panel.querySelectorAll("img[data-src]").forEach(function(img) {
                img.src = img.dataset.src;
                img.removeAttribute("data-src");
            });
        });
    });
