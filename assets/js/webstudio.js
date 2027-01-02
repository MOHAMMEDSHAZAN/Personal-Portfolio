"use strict";
const root = document.documentElement;
const theme = document.getElementById("theme-toggle");
function applyTheme(value) {
  root.dataset.theme = value;
  theme.textContent = value === "dark" ? "☀" : "☾";
  theme.setAttribute("aria-label", "Switch to " + (value === "dark" ? "light" : "dark") + " theme");
  document.querySelector('meta[name="theme-color"]').content = value === "dark" ? "#171e1a" : "#f5f3ed";
}
let saved = null;
try { saved = localStorage.getItem("webstudio-portfolio-theme"); } catch (_) {}
applyTheme(saved === "dark" || saved === "light" ? saved : "light");
theme.addEventListener("click", () => {
  const value = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(value);
  try { localStorage.setItem("webstudio-portfolio-theme", value); } catch (_) {}
});
const menu = document.querySelector(".menu-toggle");
const nav = document.getElementById("site-nav");
function closeMenu() {
  nav.classList.remove("is-open");
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Open navigation");
  menu.textContent = "☰";
}
menu.addEventListener("click", () => {
  if (nav.classList.contains("is-open")) closeMenu();
  else { nav.classList.add("is-open"); menu.setAttribute("aria-expanded", "true"); menu.setAttribute("aria-label", "Close navigation"); menu.textContent = "×"; }
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("is-open")) { closeMenu(); menu.focus(); } });
const filters = [...document.querySelectorAll(".filter")];
const cards = [...document.querySelectorAll(".project")];
filters.forEach(button => button.addEventListener("click", () => {
  const target = button.dataset.filter;
  filters.forEach(filter => { const active = filter === button; filter.classList.toggle("active", active); filter.setAttribute("aria-pressed", String(active)); });
  let visible = 0;
  cards.forEach(card => { card.hidden = target !== "all" && !card.dataset.categories.split(" ").includes(target); if (!card.hidden) visible++; });
  document.getElementById("filter-status").textContent = visible + (visible === 1 ? " project" : " projects");
}));
const links = [...nav.querySelectorAll("a")];
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      links.forEach(link => { if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current"); });
    }
  }, { rootMargin: "-15% 0px -55% 0px" });
  links.forEach(link => { const section = document.querySelector(link.hash); if (section) observer.observe(section); });
}
const copy = document.querySelector(".copy-email");
copy.addEventListener("click", async () => {
  const status = document.getElementById("copy-status");
  try {
    await navigator.clipboard.writeText(copy.dataset.email);
    status.textContent = "Email address copied.";
  } catch (_) { status.textContent = copy.dataset.email; }
});
document.getElementById("year").textContent = new Date().getFullYear();
