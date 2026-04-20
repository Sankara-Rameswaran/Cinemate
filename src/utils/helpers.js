/**
 * Returns a valid poster URL or a placeholder image.
 */
export function getPosterUrl(poster, size = 300) {
  if (!poster || poster === "N/A") {
    return `https://placehold.co/${size}x${Math.round(size * 1.5)}/161616/888888?text=No+Poster`;
  }
  return poster;
}

/**
 * Format runtime string from "142 min" → "2h 22m"
 */
export function formatRuntime(runtime) {
  if (!runtime || runtime === "N/A") return "N/A";
  const mins = parseInt(runtime);
  if (isNaN(mins)) return runtime;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m}m`;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

/**
 * Convert IMDb rating string to a star count (out of 5)
 */
export function ratingToStars(rating) {
  const r = parseFloat(rating);
  if (isNaN(r)) return 0;
  return Math.round((r / 10) * 5);
}

/**
 * Truncate a string to a given length with ellipsis
 */
export function truncate(str, maxLen = 80) {
  if (!str || str === "N/A") return "";
  if (str.length <= maxLen) return str;
  return str.slice(0, maxLen).trimEnd() + "…";
}

/**
 * Generate a color based on a rating (for visual indicators)
 */
export function ratingColor(rating) {
  const r = parseFloat(rating);
  if (isNaN(r)) return "#888";
  if (r >= 8) return "#4caf50";
  if (r >= 6) return "#f5c518";
  if (r >= 4) return "#ff9800";
  return "#e53935";
}

/**
 * Determine badge label from type
 */
export function typeBadge(type) {
  const map = { movie: "Film", series: "Series", episode: "Episode" };
  return map[type?.toLowerCase()] || type || "Unknown";
}
