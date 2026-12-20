document.addEventListener("DOMContentLoaded", () => {

    // 1. Reading Progress Bar
    const progress = document.createElement("div");
    progress.id = "reading-progress";
    document.body.prepend(progress);

    window.addEventListener("scroll", () => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = total > 0
            ? (window.scrollY / total * 100) + "%"
            : "0%";
    });

    // 2. Live Clock and Date
    const clock = document.createElement("div");
    clock.id = "live-clock";
    document.body.appendChild(clock);

    function updateClock() {
        const now = new Date();
        clock.innerHTML = now.toLocaleTimeString() + "<br>" +
            now.toLocaleDateString();
    }

    updateClock();
    setInterval(updateClock, 1000);

    // 3. Font Size Controls
    const fontPanel = document.createElement("div");
    fontPanel.id = "font-controls";
    fontPanel.innerHTML = `
        <button id="font-decrease" title="Decrease font size">A−</button>
        <button id="font-reset" title="Reset font size">A</button>
        <button id="font-increase" title="Increase font size">A+</button>
    `;
    document.body.appendChild(fontPanel);

    let fontSize = Number(localStorage.getItem("portfolio-font-size")) || 16;

    function applyFontSize() {
        document.documentElement.style.fontSize = fontSize + "px";
        localStorage.setItem("portfolio-font-size", fontSize);
    }

    applyFontSize();

    document.getElementById("font-increase").onclick = () => {
        fontSize = Math.min(fontSize + 1, 22);
        applyFontSize();
    };

    document.getElementById("font-decrease").onclick = () => {
        fontSize = Math.max(fontSize - 1, 12);
        applyFontSize();
    };

    document.getElementById("font-reset").onclick = () => {
        fontSize = 16;
        applyFontSize();
    };

    // 4. Scroll Reveal Animation
    const revealItems = document.querySelectorAll(
        "section, article, .card"
    );

    revealItems.forEach(item => item.classList.add("reveal"));

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach(item => observer.observe(item));

    // 5. Copy Email Address
    document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
        const button = document.createElement("button");
        button.className = "copy-email-btn";
        button.textContent = "Copy Email";
        button.type = "button";

        button.onclick = async () => {
            const email = link.href.replace(/^mailto:/i, "").split("?")[0];

            try {
                await navigator.clipboard.writeText(decodeURIComponent(email));
                button.textContent = "Copied!";
                setTimeout(() => button.textContent = "Copy Email", 2000);
            } catch {
                button.textContent = "Copy unavailable";
            }
        };

        link.insertAdjacentElement("afterend", button);
    });

    // 6. Back to Home Floating Button
    const home = document.createElement("a");
    home.id = "floating-home";
    home.href = "index.html";
    home.textContent = "⌂ Home";
    home.title = "Go to Home Page";
    document.body.appendChild(home);

});
