const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

// Reveal cards smoothly as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal, .fact, .partner-card").forEach((item, index) => {
  item.classList.add("reveal");
  item.style.transitionDelay = `${(index % 5) * 90}ms`;
  revealObserver.observe(item);
});

// A subtle pointer-following light on desktop.
const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", event => {
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }
});

document.getElementById("year").textContent = new Date().getFullYear();