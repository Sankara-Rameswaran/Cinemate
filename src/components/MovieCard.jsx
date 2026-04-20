import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useWatchlistContext } from "../utils/WatchlistContext";
import { getPosterUrl, typeBadge, truncate } from "../utils/helpers";

export default function MovieCard({ movie, index = 0 }) {
  const { isInWatchlist, toggleWatchlist } = useWatchlistContext();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!movie) return null;

  const inWatchlist = isInWatchlist(movie.imdbID);
  const posterUrl = imgError ? getPosterUrl("N/A") : getPosterUrl(movie.Poster);

  function handleWatchlist(e) {
    e.preventDefault();
    e.stopPropagation();
    toggleWatchlist(movie);
  }

  return (
    <Link
      to={`/movie/${movie.imdbID}`}
      className="group relative flex-shrink-0 w-44 sm:w-48 card-hover block"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Poster */}
      <div className="relative w-full aspect-[2/3] rounded-xl overflow-hidden bg-cinema-card">
        {!imgLoaded && (
          <div className="absolute inset-0 shimmer-card rounded-xl" />
        )}
        <img
          src={posterUrl}
          alt={movie.Title}
          onLoad={() => setImgLoaded(true)}
          onError={() => { setImgError(true); setImgLoaded(true); }}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 poster-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Type badge */}
        <div className="absolute top-2 left-2">
          <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-cinema-black/80 border border-cinema-border text-cinema-muted rounded-md">
            {typeBadge(movie.Type)}
          </span>
        </div>

        {/* Watchlist button */}
        <button
          onClick={handleWatchlist}
          className={`absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 z-10
            ${inWatchlist
              ? "bg-cinema-gold text-cinema-black"
              : "bg-cinema-black/70 text-white border border-cinema-border hover:bg-cinema-gold hover:text-cinema-black hover:border-cinema-gold"
            }`}
          title={inWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
        >
          {inWatchlist ? <BookmarkFilledIcon /> : <BookmarkIcon />}
        </button>

        {/* Rating badge if available */}
        {movie.imdbRating && movie.imdbRating !== "N/A" && (
          <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-cinema-black/80 px-2 py-0.5 rounded-md">
            <StarIcon />
            <span className="text-cinema-gold text-xs font-bold font-mono">{movie.imdbRating}</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="mt-2.5 px-0.5">
        <h3 className="text-white text-sm font-semibold leading-snug line-clamp-2 group-hover:text-cinema-gold transition-colors duration-200">
          {movie.Title}
        </h3>
        <p className="text-cinema-muted text-xs mt-0.5 font-mono">{movie.Year}</p>
      </div>
    </Link>
  );
}

function BookmarkIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
    </svg>
  );
}

function BookmarkFilledIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="#f5c518" stroke="none">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );
}
