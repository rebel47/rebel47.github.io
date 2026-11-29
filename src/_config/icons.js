/**
 * Inline SVG icon registry. Each icon is defined once and rendered with the
 * `icon` shortcode:
 *
 *   {% icon "download" %}                  -> class="icon"
 *   {% icon "github", "social-icon" %}     -> class="social-icon"
 *   {% icon "bulb", "" %}                  -> no class attribute
 *
 * `stroke` icons are outlined (stroke-width given), `fill` icons are solid.
 */
const ICONS = {
  // 16x16 UI icons
  download: {
    viewBox: "0 0 16 16",
    stroke: 1.8,
    body: '<path d="M8 2v9m0 0l-3-3m3 3l3-3M2 13h12"/>',
  },
  external: {
    viewBox: "0 0 16 16",
    stroke: 1.8,
    body: '<path d="M4 12L12 4M12 4H6M12 4V10"/>',
  },
  copy: {
    viewBox: "0 0 16 16",
    stroke: 1.8,
    body: '<rect x="5" y="5" width="8" height="8" rx="1.5"/><path d="M3 11V3a1 1 0 011-1h8"/>',
  },
  send: {
    viewBox: "0 0 16 16",
    stroke: 1.8,
    body: '<path d="M2 8h12M10 4l4 4-4 4"/>',
  },
  "chevron-down": {
    viewBox: "0 0 16 16",
    stroke: 1.8,
    body: '<path d="M4 6l4 4 4-4"/>',
  },
  search: {
    viewBox: "0 0 16 16",
    stroke: 1.8,
    body: '<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/>',
  },

  // Theme toggle (20x20, solid)
  sun: {
    viewBox: "0 0 20 20",
    fill: true,
    body: '<path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd"/>',
  },
  moon: {
    viewBox: "0 0 20 20",
    fill: true,
    body: '<path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>',
  },

  // Social (24x24)
  github: {
    viewBox: "0 0 24 24",
    fill: true,
    body: '<path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>',
  },
  linkedin: {
    viewBox: "0 0 24 24",
    fill: true,
    body: '<path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.66 1.66 0 0 0-1.66 1.66 1.66 1.66 0 0 0 1.66 1.66 1.66 1.66 0 0 0 1.66-1.66 1.66 1.66 0 0 0-1.66-1.66Z"/>',
  },
  mail: {
    viewBox: "0 0 24 24",
    stroke: 2,
    body: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  },

  // Skill category icons (24x24)
  bulb: {
    viewBox: "0 0 24 24",
    stroke: 1.8,
    body: '<path d="M12 2a7 7 0 017 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 01-2 2h-4a2 2 0 01-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 017-7z"/><path d="M9 21h6"/>',
  },
  chart: {
    viewBox: "0 0 24 24",
    stroke: 1.8,
    body: '<path d="M3 3v18h18"/><path d="M18 9l-5 5-4-4-3 3"/>',
  },
  monitor: {
    viewBox: "0 0 24 24",
    stroke: 1.8,
    body: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  },
};

export function icon(name, className = "icon") {
  const def = ICONS[name];
  if (!def) {
    throw new Error(`Unknown icon "${name}". Available: ${Object.keys(ICONS).join(", ")}`);
  }
  const classAttr = className ? ` class="${className}"` : "";
  const paint = def.fill
    ? 'fill="currentColor"'
    : `fill="none" stroke="currentColor" stroke-width="${def.stroke}"`;
  return `<svg${classAttr} viewBox="${def.viewBox}" ${paint} aria-hidden="true">${def.body}</svg>`;
}
