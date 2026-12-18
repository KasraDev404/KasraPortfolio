// Optional Umami analytics configuration. Leave UMAMI_DOMAIN empty to disable it.
// UMAMI_DOMAIN should be the full Umami script URL, e.g. https://analytics.example.com/script.js
export const UMAMI_SRC = process.env.UMAMI_DOMAIN || "";

// The API origin is derived from the script URL and safely defaults to an empty string.
export const UMAMI_ORIGIN = (() => {
  if (!UMAMI_SRC) return "";

  try {
    return new URL(UMAMI_SRC).origin;
  } catch {
    return "";
  }
})();
