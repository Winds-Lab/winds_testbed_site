/*
 * Theme selection, shared by every page.
 *
 * Three states, deliberately: light, dark, and "follow the system". A control
 * room that is dark at night and bright by day should not need anyone to go
 * and flip a switch, but an operator who wants it pinned must be able to pin
 * it -- so an explicit choice is remembered and a system change no longer
 * overrides it.
 *
 * The <html data-theme> attribute is set before first paint by the inline
 * snippet in each page, so there is never a flash of the wrong theme.
 */
const THEME_KEY = "strata-theme";          /* "light" | "dark" | absent = auto */

function systemTheme() {
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") || systemTheme();
}

function applyTheme(mode) {
  /* mode: "light" | "dark" | "auto" */
  if (mode === "auto") {
    localStorage.removeItem(THEME_KEY);
    document.documentElement.setAttribute("data-theme", systemTheme());
  } else {
    localStorage.setItem(THEME_KEY, mode);
    document.documentElement.setAttribute("data-theme", mode);
  }
  document.dispatchEvent(new CustomEvent("themechange",
    { detail: { theme: currentTheme() } }));
  paintThemeButton();
}

function toggleTheme() {
  applyTheme(currentTheme() === "dark" ? "light" : "dark");
}

function paintThemeButton() {
  const b = document.getElementById("themebtn");
  if (!b) return;
  const dark = currentTheme() === "dark";
  b.innerHTML = icon(dark ? "light_mode" : "dark_mode", 18);
  b.title = dark ? "Switch to light theme" : "Switch to dark theme";
  b.setAttribute("aria-label", b.title);
}

/* Follow the OS only while the operator has not chosen explicitly. */
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if (!localStorage.getItem(THEME_KEY)) {
    document.documentElement.setAttribute("data-theme", systemTheme());
    document.dispatchEvent(new CustomEvent("themechange",
      { detail: { theme: currentTheme() } }));
    paintThemeButton();
  }
});

/* ── small shared helpers every page needs ───────────────────────────── */
const esc = s => String(s).replace(/[&<>"]/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const fmtAge = s => s == null ? "never"
  : s < 90 ? Math.round(s) + "s"
  : s < 5400 ? Math.round(s / 60) + "m"
  : s < 86400 ? (s / 3600).toFixed(1) + "h"
  : (s / 86400).toFixed(1) + "d";

const clockOf = ts => new Date(ts * 1000).toTimeString().slice(0, 8);

/* Status -> the pill class and wording used across every page, so a node
   never reads as "ok" on one screen and "online" on another. */
function statusPill(status) {
  return { root:  ["p-root", "Root"],
           ok:    ["p-ok",   "Online"],
           stale: ["p-warn", "Late"],
           lost:  ["p-err",  "Silent"] }[status] || ["p-info", status];
}

document.addEventListener("DOMContentLoaded", paintThemeButton);
