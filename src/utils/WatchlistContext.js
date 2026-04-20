import React, { createContext, useContext } from "react";
import { useWatchlist } from "../hooks/useWatchlist";

const WatchlistContext = createContext(null);

export function WatchlistProvider({ children }) {
  const watchlistData = useWatchlist();
  return (
    <WatchlistContext.Provider value={watchlistData}>
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlistContext() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) throw new Error("useWatchlistContext must be inside WatchlistProvider");
  return ctx;
}
