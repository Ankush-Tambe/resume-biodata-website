document.addEventListener("DOMContentLoaded", function () {

    // Dark / Light Mode Button
    const themeBtn = document.createElement("button");
    themeBtn.id = "theme-toggle";
    themeBtn.innerHTML = "🌙 Dark Mode";
    document.body.appendChild(themeBtn);

    // Restore saved theme
    if (localStorage.getItem("website-theme") === "dark") {
        document.body.classList.add("dark-mode");
        themeBtn.innerHTML = "☀️ Light Mode";
    }

    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        const dark = document.body.classList.contains("dark-mode");

        localStorage.setItem("website-theme", dark ? "dark" : "light");
        themeBtn.innerHTML = dark ? "☀️ Light Mode" : "🌙 Dark Mode";
    });

    // Back to Top Button
    const topBtn = document.createElement("button");
    topBtn.id = "back-to-top";
    topBtn.innerHTML = "↑";
    topBtn.title = "Back to Top";
    document.body.appendChild(topBtn);

    window.addEventListener("scroll", function () {
        topBtn.style.display = window.scrollY > 250 ? "block" : "none";
    });

    topBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Active Navigation Link
    const currentPage = location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("nav a").forEach(function (link) {
        const linkPage = link.getAttribute("href")?.split("/").pop();

        if (linkPage === currentPage) {
            link.classList.add("active-page");
        }
    });

    // Automatically update year in footer
    document.querySelectorAll("footer").forEach(function (footer) {
        footer.innerHTML = footer.innerHTML.replace(
            /202[0-9]|20\d{2}/g,
            new Date().getFullYear()
        );
    });

});
