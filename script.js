// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");

const menuButton = document.createElement("button");

menuButton.className = "menu-toggle";
menuButton.innerHTML = "☰";
menuButton.setAttribute("aria-label", "Toggle navigation");
menuButton.setAttribute("aria-expanded", "false");

navbar.insertBefore(menuButton, navLinks);

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.innerHTML = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.innerHTML = "☰";
  });
});

// =====================================
// 2. SCROLL REVEAL ANIMATIONS
// =====================================

const revealElements = document.querySelectorAll(
  ".about-section, .project-card, .skills-grid div, .contact-section",
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  },
);

revealElements.forEach((element) => {
  observer.observe(element);
});

// =====================================
// 3. AUTOMATIC COPYRIGHT YEAR
// =====================================

const footerText = document.querySelector(".footer p");

footerText.innerHTML = `© ${new Date().getFullYear()} Samwel Shakwa. All rights reserved.`;

/* =====================================
   4. LIGHT MODE / DARK MODE TOGGLE
===================================== */

const themeToggle = document.getElementById("theme-toggle");

// Load the visitor's saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  document.body.classList.add("light-mode");
}

// Update the toggle button
function updateThemeButton() {
  const isLightMode = document.body.classList.contains("light-mode");

  themeToggle.innerHTML = isLightMode ? "🌙" : "☀️";

  themeToggle.setAttribute(
    "aria-label",
    isLightMode ? "Switch to dark mode" : "Switch to light mode",
  );
}

// Display the correct icon when the page loads
updateThemeButton();

// Switch themes when clicked
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  const isLightMode = document.body.classList.contains("light-mode");

  // Save the visitor's preference
  localStorage.setItem("portfolio-theme", isLightMode ? "light" : "dark");

  updateThemeButton();
});
