
// =========================
// KARTIK'S PORTFOLIO
// JavaScript Functionality
// =========================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });

    // Close menu after clicking a navigation link

    const navItems = navLinks.querySelectorAll("a");

    navItems.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
        });
    });
}


// 2. DYNAMIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 3. CONSOLE MESSAGE

console.log("Welcome to Kartik's Portfolio!");
console.log("Website loaded successfully.");
