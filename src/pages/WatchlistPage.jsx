import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useWatchlistContext } from "../utils/WatchlistContext";
import MovieCard from "../components/MovieCard";
import EmptyState from "../components/EmptyState";

export default function WatchlistPage() {
  const { watchlist, removeFromWatchlist } = useWatchlistContext();
  const [confirmClear, setConfirmClear] = useState(false);

  function handleClearAll() {
    if (confirmClear) {
      watchlist.forEach((m) => removeFromWatchlist(m.imdbID));
      setConfirmClear(false);
    } else {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 3000);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="font-display text-4xl sm:text-5xl tracking-wider text-white">MY WATCHLIST</h1>
          <p className="text-cinema-muted text-sm mt-1">
            {watchlist.length === 0
              ? "Nothing saved yet"
              : `${watchlist.length} film${watchlist.length !== 1 ? "s" : ""} saved`}
          </p>
        </div>

        {watchlist.length > 0 && (
          <button
            onClick={handleClearAll}
            className={`text-sm px-4 py-2 rounded-lg border transition-all duration-200
              ${confirmClear
                ? "border-red-500 text-red-400 bg-red-500/10 hover:bg-red-500/20"
                : "border-cinema-border text-cinema-muted hover:border-cinema-muted hover:text-white"
              }`}
          >
            {confirmClear ? "⚠ Confirm Clear All?" : "Clear All"}
          </button>
        )}
      </div>

      {/* Grid */}
      {watchlist.length === 0 ? (
        <EmptyState
          type="watchlist"
          action={
            <Link to="/search" className="btn-primary">
              Discover Movies
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
          {watchlist.map((movie, i) => (
            <div key={movie.imdbID} className="relative group/item animate-slide-up" style={{ animationDelay: `${i * 40}ms` }}>
              <MovieCard movie={movie} index={i} />
              {/* Quick remove button */}
              <button
                onClick={() => removeFromWatchlist(movie.imdbID)}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-red-600/80 text-white flex items-center justify-center
                           opacity-0 group-hover/item:opacity-100 transition-all duration-200 hover:bg-red-500 z-20 text-xs font-bold"
                title="Remove from watchlist"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Stats bar */}
      {watchlist.length > 0 && (
        <div className="mt-12 p-5 bg-cinema-card border border-cinema-border rounded-2xl">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 text-center">
            <StatItem
              label="Total Saved"
              value={watchlist.length}
            />
            <StatItem
              label="Movies"
              value={watchlist.filter((m) => m.Type === "movie").length}
            />
            <StatItem
              label="Series"
              value={watchlist.filter((m) => m.Type === "series").length}
            />
            <StatItem
              label="Avg. Rating"
              value={
                (() => {
                  const rated = watchlist.filter((m) => m.imdbRating && m.imdbRating !== "N/A");
                  if (!rated.length) return "N/A";
                  const avg = rated.reduce((s, m) => s + parseFloat(m.imdbRating), 0) / rated.length;
                  return avg.toFixed(1);
                })()
              }
              gold
            />
          </div>
        </div>
      )}
    </div>
  );
}

function StatItem({ label, value, gold }) {
  return (
    <div>
      <p className={`font-display text-3xl tracking-wider ${gold ? "gold-text" : "text-white"}`}>{value}</p>
      <p className="text-cinema-muted text-xs mt-1 uppercase tracking-widest">{label}</p>
    </div>
  );
}
