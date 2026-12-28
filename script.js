"use strict";

const navToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Toggle navigation");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      const moreMenu = link.closest(".nav-more");
      if (moreMenu) moreMenu.removeAttribute("open");
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Toggle navigation");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.focus();
    }
  });
}

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) return;

    const subject = encodeURIComponent("Portfolio enquiry from " + name);
    const body = encodeURIComponent(
      "Hi Sajid,\n\n" + message + "\n\nFrom: " + name + " (" + email + ")"
    );
    window.location.href =
      "mailto:raian.12511010.cse@gmail.com?subject=" + subject + "&body=" + body;
  });
}

/* Theme preference persists across visits. */
(() => {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const storageKey = "sajid-portfolio-theme";

  const readTheme = () => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved === "dark" || saved === "light" ? saved : "light";
    } catch {
      return "light";
    }
  };

  const applyTheme = (theme, persist = true) => {
    root.dataset.theme = theme;
    const dark = theme === "dark";
    if (icon) icon.textContent = dark ? "☀" : "☾";
    if (themeColor) themeColor.setAttribute("content", dark ? "#111522" : "#fbfbfa");
    if (toggle) {
      const label = dark ? "Switch to light mode" : "Switch to dark mode";
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);
    }
    if (persist) {
      try { localStorage.setItem(storageKey, theme); } catch { /* Storage may be blocked. */ }
    }
  };

  applyTheme(readTheme(), false);
  if (toggle) {
    toggle.addEventListener("click", () => {
      applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
    });
  }
})();

/* Reveal content gently as it enters the viewport. */
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

/* Keep the current section reflected in the desktop navigation. */
const observedSections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window && navLinks && observedSections.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.querySelectorAll("a").forEach((link) => {
        const current = link.getAttribute("href") === "#" + entry.target.id;
        link.classList.toggle("active", current);
        if (current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  observedSections.forEach((section) => sectionObserver.observe(section));
}
