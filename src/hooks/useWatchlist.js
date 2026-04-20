import { useState, useCallback } from "react";

const STORAGE_KEY = "cinemate_watchlist";

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveToStorage(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.error("Failed to save watchlist:", e);
  }
}

/**
 * Custom hook for managing a persistent watchlist via localStorage.
 */
export function useWatchlist() {
  const [watchlist, setWatchlist] = useState(loadFromStorage);

  const addToWatchlist = useCallback((movie) => {
    setWatchlist((prev) => {
      if (prev.some((m) => m.imdbID === movie.imdbID)) return prev;
      const updated = [movie, ...prev];
      saveToStorage(updated);
      return updated;
    });
  }, []);

  const removeFromWatchlist = useCallback((imdbID) => {
    setWatchlist((prev) => {
      const updated = prev.filter((m) => m.imdbID !== imdbID);
      saveToStorage(updated);
      return updated;
    });
  }, []);

  const isInWatchlist = useCallback(
    (imdbID) => watchlist.some((m) => m.imdbID === imdbID),
    [watchlist]
  );

  const toggleWatchlist = useCallback(
    (movie) => {
      if (isInWatchlist(movie.imdbID)) {
        removeFromWatchlist(movie.imdbID);
      } else {
        addToWatchlist(movie);
      }
    },
    [isInWatchlist, addToWatchlist, removeFromWatchlist]
  );

  return { watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist, toggleWatchlist };
}
