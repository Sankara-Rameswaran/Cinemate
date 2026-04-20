import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useWatchlistContext } from "../utils/WatchlistContext";
import { getPosterUrl, formatRuntime, ratingColor } from "../utils/helpers";

const HERO_IDS_META = [
  { imdbID: "tt0816692", title: "Interstellar", tagline: "Mankind was born on Earth. It was never meant to die here." },
  { imdbID: "tt0468569", title: "The Dark Knight", tagline: "Why so serious?" },
  { imdbID: "tt1375666", title: "Inception", tagline: "Your mind is the scene of the crime." },
  { imdbID: "tt4154796", title: "Avengers: Endgame", tagline: "Whatever it takes." },
];

export default function HeroSection({ movies }) {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const { isInWatchlist, toggleWatchlist } = useWatchlistContext();

  const movie = movies?.[current];

  useEffect(() => {
    if (!movies?.length) return;
    const timer = setInterval(() => {
      setTransitioning(true);
      setTimeout(() => {
        setCurrent((c) => (c + 1) % movies.length);
        setTransitioning(false);
      }, 400);
    }, 6000);
    return () => clearInterval(timer);
  }, [movies]);

  if (!movie) {
    return (
      <div className="w-full h-[60vh] bg-cinema-dark shimmer-card rounded-2xl mb-12" />
    );
  }

  const meta = HERO_IDS_META.find((m) => m.imdbID === movie.imdbID);

  return (
    <div className="relative w-full mb-12 rounded-2xl overflow-hidden" style={{ minHeight: "70vh" }}>
      {/* Background poster */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${transitioning ? "opacity-0" : "opacity-100"}`}
        style={{
          backgroundImage: `url(${getPosterUrl(movie.Poster)})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          filter: "blur(0px)",
        }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-cinema-black via-cinema-black/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-cinema-black via-transparent to-cinema-black/30" />

      {/* Content */}
      <div className={`relative z-10 flex flex-col justify-end h-full p-8 sm:p-12 min-h-[70vh] transition-all duration-400 ${transitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}>
        <div className="max-w-xl">
          {/* Badge */}
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2.5 py-1 bg-cinema-gold text-cinema-black text-xs font-bold uppercase tracking-widest rounded-md">
              Featured
            </span>
            {movie.imdbRating && movie.imdbRating !== "N/A" && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-cinema-border bg-cinema-black/50">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="#f5c518"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                <span className="text-cinema-gold text-xs font-bold font-mono">{movie.imdbRating}</span>
                <span className="text-cinema-muted text-xs">/10</span>
              </div>
            )}
          </div>

          {/* Title */}
          <h1 className="font-display text-5xl sm:text-7xl tracking-wide text-white leading-none mb-3">
            {movie.Title}
          </h1>

          {/* Tagline */}
          {meta?.tagline && (
            <p className="text-cinema-muted italic text-sm mb-3">"{meta.tagline}"</p>
          )}

          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-3 mb-5 text-sm text-gray-300">
            <span className="font-mono text-cinema-muted">{movie.Year}</span>
            {movie.Runtime && movie.Runtime !== "N/A" && (
              <>
                <span className="text-cinema-border">•</span>
                <span>{formatRuntime(movie.Runtime)}</span>
              </>
            )}
            {movie.Genre && movie.Genre !== "N/A" && (
              <>
                <span className="text-cinema-border">•</span>
                <span className="text-cinema-muted">{movie.Genre?.split(",").slice(0, 2).join(", ")}</span>
              </>
            )}
          </div>

          {/* Plot */}
          {movie.Plot && movie.Plot !== "N/A" && (
            <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-3 max-w-md">
              {movie.Plot}
            </p>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Link to={`/movie/${movie.imdbID}`} className="btn-primary flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              View Details
            </Link>
            <button
              onClick={() => toggleWatchlist(movie)}
              className={`btn-ghost flex items-center gap-2 ${isInWatchlist(movie.imdbID) ? "border-cinema-gold text-cinema-gold" : ""}`}
            >
              {isInWatchlist(movie.imdbID) ? "✓ In Watchlist" : "+ Watchlist"}
            </button>
          </div>
        </div>
      </div>

      {/* Carousel dots */}
      {movies?.length > 1 && (
        <div className="absolute bottom-5 right-8 flex gap-2 z-20">
          {movies.map((_, i) => (
            <button
              key={i}
              onClick={() => { setTransitioning(true); setTimeout(() => { setCurrent(i); setTransitioning(false); }, 300); }}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-cinema-gold" : "w-1.5 bg-cinema-border hover:bg-gray-500"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
