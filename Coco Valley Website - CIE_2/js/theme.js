// theme.js - Dark / Light mode for every page of Coco Valley

// Name used to save the chosen theme in the browser (localStorage)
const themeKey = "cocoValleyTheme";

// Create the toggle button
const themeButton = document.createElement("button");
themeButton.type = "button";
themeButton.className = "theme-toggle";

// Put the button inside the header (navigation bar). If a page has no header (login page), it floats at the top right.
const header = document.querySelector("header");
if (header) {
    header.appendChild(themeButton);
} else {
    themeButton.classList.add("theme-floating");
    document.body.appendChild(themeButton);
}

// Apply a theme: "dark" or "light"
function applyTheme(mode) {
    if (mode === "dark") {
        document.body.classList.add("dark-mode");      // add dark class
        themeButton.textContent = "☀️";                // sun icon -> click to go Light
        themeButton.title = "Switch to Light Mode";
    } else {
        document.body.classList.remove("dark-mode");   // remove dark class
        themeButton.textContent = "🌙";                // moon icon -> click to go Dark
        themeButton.title = "Switch to Dark Mode";
    }
}

// When the button is clicked, switch the theme and save it
themeButton.addEventListener("click", function () {
    let newMode;
    if (document.body.classList.contains("dark-mode")) {
        newMode = "light";
    } else {
        newMode = "dark";
    }
    applyTheme(newMode);
    localStorage.setItem(themeKey, newMode);   // remember for other pages / refresh
});

// When the page loads, read the saved theme (default is light)
const savedTheme = localStorage.getItem(themeKey);
applyTheme(savedTheme === "dark" ? "dark" : "light");
