import React, { useRef } from "react";
import MovieCard from "./MovieCard";
import SkeletonCard from "./SkeletonCard";

export default function MovieRow({ title, movies, loading, error, subtitle }) {
  const rowRef = useRef(null);

  function scroll(dir) {
    const el = rowRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 600, behavior: "smooth" });
  }

  return (
    <section className="mb-12">
      {/* Header */}
      <div className="flex items-end justify-between mb-5 px-1">
        <div>
          <h2 className="font-display text-3xl tracking-wider text-white">{title}</h2>
          {subtitle && <p className="text-cinema-muted text-sm mt-0.5">{subtitle}</p>}
        </div>
        <div className="hidden sm:flex gap-2">
          <button
            onClick={() => scroll(-1)}
            className="w-8 h-8 rounded-full border border-cinema-border text-gray-400 hover:border-cinema-gold hover:text-cinema-gold flex items-center justify-center transition-all duration-200"
          >
            ‹
          </button>
          <button
            onClick={() => scroll(1)}
            className="w-8 h-8 rounded-full border border-cinema-border text-gray-400 hover:border-cinema-gold hover:text-cinema-gold flex items-center justify-center transition-all duration-200"
          >
            ›
          </button>
        </div>
      </div>

      {/* Row */}
      {error ? (
        <div className="text-cinema-muted text-sm py-4 px-1">{error}</div>
      ) : (
        <div ref={rowRef} className="scroll-row flex gap-4 pb-2">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : movies?.map((movie, i) => (
                <MovieCard key={movie.imdbID} movie={movie} index={i} />
              ))}
        </div>
      )}
    </section>
  );
}
