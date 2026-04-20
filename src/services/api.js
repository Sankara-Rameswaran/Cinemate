// OMDb API Service
// Get your free API key at: https://www.omdbapi.com/apikey.aspx
// Replace the key below with your own key

const API_KEY = "trilogy"; // Free demo key - replace with your own from omdbapi.com
const BASE_URL = "https://www.omdbapi.com";

/**
 * Generic fetch wrapper with error handling
 */
async function apiFetch(params) {
  const url = new URL(BASE_URL);
  url.searchParams.append("apikey", API_KEY);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.append(key, value);
    }
  });

  const res = await fetch(url.toString());

  if (!res.ok) {
    throw new Error(`Network error: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();

  if (data.Response === "False") {
    throw new Error(data.Error || "No results found.");
  }

  return data;
}

/**
 * Search movies/series by title keyword
 * @param {string} query - Search term
 * @param {number} page - Page number (1-100)
 * @param {string} type - "movie" | "series" | "episode" | "" (all)
 */
export async function searchMovies(query, page = 1, type = "") {
  const params = { s: query, page };
  if (type) params.type = type;
  return apiFetch(params);
}

/**
 * Get full movie details by IMDb ID
 * @param {string} imdbID - IMDb ID (e.g. "tt0120737")
 */
export async function getMovieById(imdbID) {
  return apiFetch({ i: imdbID, plot: "full" });
}

/**
 * Get movie details by title (less accurate, prefer ID)
 * @param {string} title
 * @param {number} year
 */
export async function getMovieByTitle(title, year = "") {
  const params = { t: title, plot: "full" };
  if (year) params.y = year;
  return apiFetch(params);
}

/**
 * Fetch multiple movies by an array of IMDb IDs
 * Used for trending/featured sections
 */
export async function fetchMoviesByIds(ids) {
  const promises = ids.map((id) => getMovieById(id).catch(() => null));
  const results = await Promise.all(promises);
  return results.filter(Boolean);
}

// Predefined trending movie IMDb IDs (popular & recognizable)
export const TRENDING_IDS = [
  "tt9362722", // Spider-Man: Across the Spider-Verse
  "tt1745960", // Top Gun: Maverick
  "tt10366206", // John Wick: Chapter 4
  "tt6791350", // Guardians of the Galaxy Vol. 3
  "tt15398776", // Oppenheimer
  "tt1517268", // Barbie
  "tt9593904", // Mission: Impossible – Dead Reckoning
  "tt5109784", // Indiana Jones and the Dial of Destiny
  "tt8589698", // Aquaman and the Lost Kingdom
  "tt6263850", // Fast X
];

export const FEATURED_IDS = [
  "tt0816692", // Interstellar
  "tt0468569", // The Dark Knight
  "tt1375666", // Inception
  "tt4154796", // Avengers: Endgame
  "tt0133093", // The Matrix
];

export const CLASSIC_IDS = [
  "tt0111161", // The Shawshank Redemption
  "tt0068646", // The Godfather
  "tt0108052", // Schindler's List
  "tt0167260", // The Lord of the Rings: Return of the King
  "tt0110912", // Pulp Fiction
  "tt0137523", // Fight Club
];
