// ADNAN WEB STORE - JavaScript

// 1. Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");

    menuBtn.textContent =
      nav.classList.contains("active") ? "✕" : "☰";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      menuBtn.textContent = "☰";
    });
  });
}

// 2. Automatic Copyright Year
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// 3. Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(event) {
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

// 4. Scroll Animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

document.querySelectorAll(
  ".service-card, .project-card, .about-grid"
).forEach(element => {
  element.classList.add("reveal");
  observer.observe(element);
});

console.log("ADNAN WEB STORE is running successfully!");