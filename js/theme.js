
document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme-toggle");

    if (!button) {
        console.error("Theme button not found!");
        return;
    }

    function setTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);

        const dark = theme === "dark";

        button.textContent = dark ? "☀️ Light Mode" : "🌙 Dark Mode";
        button.setAttribute("aria-pressed", String(dark));

        localStorage.setItem("portfolio-theme", theme);
    }

    const savedTheme = localStorage.getItem("portfolio-theme");
    setTheme(savedTheme === "dark" ? "dark" : "light");

    button.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        setTheme(current === "dark" ? "light" : "dark");
    });
});
