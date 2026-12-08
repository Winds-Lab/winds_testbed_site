/*
 * Inline SVG icons, in place of the Material Symbols font the design calls for.
 *
 * That font is a 1.1 MB variable file for the eighteen glyphs this console
 * actually uses. These paths are drawn to match its 24px optical grid and
 * inherit currentColor, so they style exactly like the font would.
 *
 *   icon("warning")            -> <svg> string at 1em
 *   icon("warning", 18)        -> explicit pixel size
 */
const ICON_PATHS = {
  light_mode:  "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5v3m0 14v3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M2 12h3m14 0h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1",
  dark_mode:   "M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z",
  warning:     "M12 3 2 20h20L12 3zm0 6v5m0 3v.01",
  sensors:     "M12 12v.01M8.5 8.5a5 5 0 0 0 0 7m7-7a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8m12.8-12.8a9 9 0 0 1 0 12.8",
  thermostat:  "M12 14.8V5a2 2 0 1 1 4 0v9.8a4 4 0 1 1-4 0z",
  hub:         "M12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm14 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 12v3m0 0-5 2m5-2 5 2",
  account_tree:"M9 3h6v4H9zM3 15h6v4H3zm12 0h6v4h-6zM12 7v4M6 15v-2h12v2",
  route:       "M6 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm12 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM6 8v4a4 4 0 0 0 4 4h4",
  map:         "m9 4-6 2v14l6-2 6 2 6-2V4l-6 2-6-2zm0 0v14m6-12v14",
  layers:      "m12 3 9 5-9 5-9-5 9-5zm9 9-9 5-9-5m18 4-9 5-9-5",
  lightbulb:   "M9 18h6m-5 3h4m-5-6a6 6 0 1 1 6 0c-.6.5-1 1.2-1 2H10c0-.8-.4-1.5-1-2z",
  fit_screen:  "M4 9V4h5M20 9V4h-5M4 15v5h5m11-5v5h-5",
  open_in_new: "M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
  arrow_back:  "M19 12H5m0 0 6-6m-6 6 6 6",
  expand_more: "m6 9 6 6 6-6",
  pause:       "M9 5v14M15 5v14",
  add:         "M12 5v14M5 12h14",
  remove:      "M5 12h14",
  check:       "m5 13 4 4L19 7",
  close:       "M6 6l12 12M18 6 6 18",
  radio:       "M12 11a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM4 7h16v12H4zM7 7l10-4",
  battery:     "M6 8h11a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zm14 2v4",
  speed:       "M12 15a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 0 5-5M4 19a9 9 0 1 1 16 0",
  history:     "M12 7v5l3 2M3 12a9 9 0 1 0 2-5.6M3 4v3h3",
};

function icon(name, size) {
  const d = ICON_PATHS[name];
  if (!d) return "";
  const s = size ? `${size}px` : "1em";
  return `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
    stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
}
