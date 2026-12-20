document.addEventListener("DOMContentLoaded", () => {

    // Create an accessibility toolbar
    const toolbar = document.createElement("div");
    toolbar.id = "ultimate-toolbar";

    toolbar.innerHTML = `
        <button id="reading-mode" type="button">📖 Reading Mode</button>
        <button id="contrast-mode" type="button">◐ Contrast</button>
        <button id="share-site" type="button">↗ Share</button>
    `;

    document.body.appendChild(toolbar);

    // Reading mode
    document.getElementById("reading-mode").addEventListener("click", function () {
        document.body.classList.toggle("reading-mode");

        this.textContent = document.body.classList.contains("reading-mode")
            ? "✕ Exit Reading"
            : "📖 Reading Mode";
    });

    // High contrast mode
    document.getElementById("contrast-mode").addEventListener("click", function () {
        document.body.classList.toggle("high-contrast");

        this.textContent = document.body.classList.contains("high-contrast")
            ? "✓ Normal Contrast"
            : "◐ Contrast";
    });

    // Share website
    document.getElementById("share-site").addEventListener("click", async function () {
        const shareData = {
            title: document.title,
            text: "Visit my professional portfolio website",
            url: location.href
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(location.href);
                this.textContent = "✓ Link Copied";
                setTimeout(() => this.textContent = "↗ Share", 2000);
            }
        } catch (error) {
            if (error.name !== "AbortError") {
                this.textContent = "Sharing unavailable";
            }
        }
    });

    // Keyboard accessibility: Escape exits reading mode
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            document.body.classList.remove("reading-mode");
            document.getElementById("reading-mode").textContent = "📖 Reading Mode";
        }
    });

    // Improve image accessibility where alt text is missing
    document.querySelectorAll("img").forEach(img => {
        if (!img.hasAttribute("alt")) {
            img.alt = img.getAttribute("title") || "Portfolio image";
        }
    });

    // Add a skip navigation link
    if (!document.getElementById("skip-navigation")) {
        const skip = document.createElement("a");
        skip.id = "skip-navigation";
        skip.href = "#main-content";
        skip.textContent = "Skip to main content";
        document.body.prepend(skip);

        const main = document.querySelector("main");

        if (main && !main.id) {
            main.id = "main-content";
        } else if (!main) {
            const firstSection = document.querySelector("section");
            if (firstSection && !firstSection.id) {
                firstSection.id = "main-content";
                skip.href = "#main-content";
            }
        }
    }

});
