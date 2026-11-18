// Read the saved colour theme. If storage is unavailable, use light mode.
let savedTheme = "light";
try {
    savedTheme = localStorage.getItem("portfolio-theme") || "light";
} catch (error) {
    savedTheme = "light";
}

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

// Find the theme button on the current page.
const themeButton = document.getElementById("themeToggle");

function updateThemeButton() {
    if (!themeButton) return;

    const isDark = document.body.classList.contains("dark");
    themeButton.textContent = isDark ? "☀" : "☾";
    themeButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
    );
}

// Switch themes when the user clicks the button.
if (themeButton) {
    updateThemeButton();

    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark");

        const currentTheme = document.body.classList.contains("dark") ? "dark" : "light";

        try {
            localStorage.setItem("portfolio-theme", currentTheme);
        } catch (error) {
            // Theme switching remains available for the current page.
        }

        updateThemeButton();
    });
}

// Insert the current year into every footer year element.
document.querySelectorAll(".current-year").forEach(function (yearElement) {
    yearElement.textContent = new Date().getFullYear();
});