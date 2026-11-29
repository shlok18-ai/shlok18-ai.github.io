const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Fade sections and cards in as they scroll into view
if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach((entry, index) => {
      entry.target.style.setProperty("--delay", `${index * 0.1}s`);
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".section-heading, .about-lead, .about-details > div, .skill-card, .project-card, .contact-inner > div")
    .forEach(element => {
      element.classList.add("reveal");
      // Remove the helper classes afterwards so hover effects stay smooth
      element.addEventListener("animationend", event => {
        if (event.target === element) element.classList.remove("reveal", "in-view");
      });
      observer.observe(element);
    });
}

// Progress bar, header shadow and active menu link
const header = document.querySelector(".site-header");
const progress = document.querySelector(".scroll-progress");
const sections = document.querySelectorAll("main section[id]");

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
  header.classList.toggle("scrolled", window.scrollY > 10);

  let current = "home";
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = section.id;
  });
  if (max > 0 && window.scrollY >= max - 2) current = "contact";
  nav.querySelectorAll("a").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();
