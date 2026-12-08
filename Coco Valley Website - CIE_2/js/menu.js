// menu.js - responsive navigation menu (hamburger button for small screens)

const siteHeader = document.querySelector("header");
const siteNav = document.querySelector("header nav");

// pages like the login page have no header, so only run if both exist
if (siteHeader && siteNav) {

    // create the menu button
    const menuButton = document.createElement("button");
    menuButton.type = "button";
    menuButton.className = "menu-btn";
    menuButton.textContent = "☰";
    menuButton.title = "Open menu";
    siteHeader.appendChild(menuButton);

    // click on button -> open or close the menu
    menuButton.addEventListener("click", function () {
        siteNav.classList.toggle("menu-open");

        if (siteNav.classList.contains("menu-open")) {
            menuButton.textContent = "✕";
            menuButton.title = "Close menu";
        } else {
            menuButton.textContent = "☰";
            menuButton.title = "Open menu";
        }
    });

    // close the menu when a link inside it is clicked
    const navLinks = siteNav.querySelectorAll("a");
    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener("click", function () {
            siteNav.classList.remove("menu-open");
            menuButton.textContent = "☰";
        });
    }
}
