document.addEventListener("DOMContentLoaded", () => {

    // 1. Visitor counter (local browser only)
    const counter = document.createElement("div");
    counter.id = "portfolio-visitor-count";

    let visits = Number(localStorage.getItem("portfolio-visits") || 0) + 1;
    localStorage.setItem("portfolio-visits", visits);

    counter.textContent = "Your visits: " + visits;
    document.body.appendChild(counter);

    // 2. Profile image hover effect
    document.querySelectorAll(
        'img[src*="profile"], img[src*="photo"], .profile img'
    ).forEach(img => img.classList.add("profile-hover"));

    // 3. Animated skill bars
    document.querySelectorAll("[data-skill]").forEach(skill => {
        const percent = Math.max(0, Math.min(100,
            Number(skill.dataset.skill) || 0
        ));

        skill.classList.add("skill-track");

        const fill = document.createElement("span");
        fill.className = "skill-fill";
        fill.style.width = percent + "%";
        skill.appendChild(fill);
    });

    // 4. Copy current page URL
    const copyPage = document.createElement("button");
    copyPage.id = "copy-page-link";
    copyPage.textContent = "🔗 Copy Page Link";
    copyPage.type = "button";

    copyPage.onclick = async () => {
        try {
            await navigator.clipboard.writeText(location.href);
            copyPage.textContent = "✓ Link Copied";
            setTimeout(() => {
                copyPage.textContent = "🔗 Copy Page Link";
            }, 2000);
        } catch {
            copyPage.textContent = "Copy unavailable";
        }
    };

    document.body.appendChild(copyPage);

    // 5. Keyboard shortcuts
    document.addEventListener("keydown", event => {
        if (event.altKey && event.key.toLowerCase() === "h") {
            location.href = "index.html";
        }

        if (event.altKey && event.key.toLowerCase() === "p") {
            window.print();
        }

        if (event.altKey && event.key.toLowerCase() === "t") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    });

    // 6. Lazy loading images
    document.querySelectorAll("img").forEach(img => {
        img.loading = "lazy";
        img.decoding = "async";
    });

    // 7. Secure external links
    document.querySelectorAll('a[href^="http"]').forEach(link => {
        if (link.hostname !== location.hostname) {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }
    });

});
