import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getMovieById } from "../services/api";
import { useWatchlistContext } from "../utils/WatchlistContext";
import { getPosterUrl, formatRuntime, ratingColor, truncate } from "../utils/helpers";

export default function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isInWatchlist, toggleWatchlist } = useWatchlistContext();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setMovie(null);
    setImgError(false);
    window.scrollTo({ top: 0, behavior: "smooth" });

    getMovieById(id)
      .then(setMovie)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <DetailSkeleton />;

  if (error || !movie) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center animate-fade-in">
        <div className="text-5xl mb-4">🎬</div>
        <h2 className="font-display text-3xl text-white mb-2">Movie not found</h2>
        <p className="text-cinema-muted text-sm mb-6">{error || "This movie doesn't exist or couldn't be loaded."}</p>
        <button onClick={() => navigate(-1)} className="btn-primary">← Go Back</button>
      </div>
    );
  }

  const inWatchlist = isInWatchlist(movie.imdbID);
  const posterUrl = imgError ? getPosterUrl("N/A", 400) : getPosterUrl(movie.Poster);

  const ratings = (movie.Ratings || []).filter((r) => r.Value !== "N/A");

  function InfoRow({ label, value }) {
    if (!value || value === "N/A") return null;
    return (
      <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 py-3 border-b border-cinema-border/50">
        <span className="text-cinema-muted text-sm w-28 flex-shrink-0">{label}</span>
        <span className="text-gray-200 text-sm">{value}</span>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-cinema-muted hover:text-white text-sm transition-colors group"
        >
          <span className="group-hover:-translate-x-1 transition-transform duration-200">←</span>
          Back
        </button>
      </div>

      {/* Hero backdrop */}
      <div className="relative w-full overflow-hidden mb-10" style={{ minHeight: "340px" }}>
        {/* Blurred background poster */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${posterUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center 20%",
            filter: "blur(40px) brightness(0.3)",
            transform: "scale(1.1)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cinema-black/30 to-cinema-black" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-10">
          <div className="flex flex-col sm:flex-row gap-8 items-start">
            {/* Poster */}
            <div className="flex-shrink-0 w-48 sm:w-56 mx-auto sm:mx-0">
              <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-cinema-border">
                <img
                  src={posterUrl}
                  alt={movie.Title}
                  onError={() => setImgError(true)}
                  className="w-full aspect-[2/3] object-cover"
                />
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              {/* Type + Year badge */}
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                {movie.Type && (
                  <span className="px-2.5 py-1 bg-cinema-gold text-cinema-black text-xs font-bold uppercase tracking-widest rounded-md">
                    {movie.Type === "movie" ? "Film" : movie.Type}
                  </span>
                )}
                <span className="text-cinema-muted text-sm font-mono">{movie.Year}</span>
                {movie.Rated && movie.Rated !== "N/A" && (
                  <span className="px-2 py-0.5 border border-cinema-border text-cinema-muted text-xs rounded">
                    {movie.Rated}
                  </span>
                )}
                {movie.Runtime && movie.Runtime !== "N/A" && (
                  <span className="text-cinema-muted text-sm">· {formatRuntime(movie.Runtime)}</span>
                )}
              </div>

              {/* Title */}
              <h1 className="font-display text-4xl sm:text-6xl tracking-wider text-white leading-none mb-4">
                {movie.Title}
              </h1>

              {/* Genres */}
              {movie.Genre && movie.Genre !== "N/A" && (
                <div className="flex flex-wrap gap-2 mb-5">
                  {movie.Genre.split(",").map((g) => (
                    <span
                      key={g}
                      className="px-3 py-1 border border-cinema-border text-gray-300 text-xs rounded-full hover:border-cinema-gold hover:text-cinema-gold transition-colors cursor-default"
                    >
                      {g.trim()}
                    </span>
                  ))}
                </div>
              )}

              {/* IMDb Rating */}
              {movie.imdbRating && movie.imdbRating !== "N/A" && (
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex items-center gap-2 bg-cinema-card border border-cinema-border rounded-xl px-4 py-2.5">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#f5c518">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                    <span className="text-cinema-gold font-bold text-xl font-mono">{movie.imdbRating}</span>
                    <span className="text-cinema-muted text-sm">/10</span>
                  </div>
                  {movie.imdbVotes && movie.imdbVotes !== "N/A" && (
                    <span className="text-cinema-muted text-xs">{movie.imdbVotes} votes</span>
                  )}
                </div>
              )}

              {/* Plot */}
              {movie.Plot && movie.Plot !== "N/A" && (
                <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-2xl">
                  {movie.Plot}
                </p>
              )}

              {/* Actions */}
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => toggleWatchlist(movie)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 active:scale-95
                    ${inWatchlist
                      ? "bg-cinema-gold/10 border border-cinema-gold text-cinema-gold hover:bg-cinema-gold hover:text-cinema-black"
                      : "bg-cinema-card border border-cinema-border text-white hover:border-cinema-gold hover:text-cinema-gold"
                    }`}
                >
                  {inWatchlist ? (
                    <><CheckIcon /> In Watchlist</>
                  ) : (
                    <><PlusIcon /> Add to Watchlist</>
                  )}
                </button>

                {movie.imdbID && (
                  <a
                    href={`https://www.imdb.com/title/${movie.imdbID}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#f5c518] text-black hover:bg-yellow-300 transition-all duration-200 active:scale-95"
                  >
                    <ImdbIcon /> IMDb Page
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Details table */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl tracking-wider text-white mb-4">FILM DETAILS</h2>
            <div className="bg-cinema-card rounded-2xl p-5 border border-cinema-border divide-y divide-cinema-border/30">
              <InfoRow label="Director" value={movie.Director} />
              <InfoRow label="Writers" value={movie.Writer} />
              <InfoRow label="Cast" value={movie.Actors} />
              <InfoRow label="Language" value={movie.Language} />
              <InfoRow label="Country" value={movie.Country} />
              <InfoRow label="Released" value={movie.Released} />
              <InfoRow label="Awards" value={movie.Awards} />
              <InfoRow label="Box Office" value={movie.BoxOffice} />
              <InfoRow label="Production" value={movie.Production} />
              {movie.totalSeasons && movie.totalSeasons !== "N/A" && (
                <InfoRow label="Seasons" value={`${movie.totalSeasons} seasons`} />
              )}
            </div>
          </div>

          {/* Right: Ratings */}
          <div>
            <h2 className="font-display text-2xl tracking-wider text-white mb-4">RATINGS</h2>
            <div className="space-y-3">
              {ratings.length > 0 ? ratings.map((r) => (
                <RatingCard key={r.Source} source={r.Source} value={r.Value} />
              )) : (
                <div className="bg-cinema-card rounded-2xl p-5 border border-cinema-border text-cinema-muted text-sm">
                  No ratings available
                </div>
              )}
            </div>

            {/* Metascore */}
            {movie.Metascore && movie.Metascore !== "N/A" && (
              <div className="mt-4 bg-cinema-card rounded-2xl p-5 border border-cinema-border">
                <p className="text-cinema-muted text-xs mb-2 uppercase tracking-widest">Metascore</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg text-white"
                    style={{ backgroundColor: ratingColor(movie.Metascore / 10) }}
                  >
                    {movie.Metascore}
                  </div>
                  <span className="text-gray-300 text-sm">Based on critic reviews</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function RatingCard({ source, value }) {
  const icons = {
    "Internet Movie Database": "⭐",
    "Rotten Tomatoes": "🍅",
    "Metacritic": "🎯",
  };
  return (
    <div className="bg-cinema-card rounded-2xl p-4 border border-cinema-border flex items-center justify-between">
      <div>
        <p className="text-cinema-muted text-xs uppercase tracking-widest mb-0.5">{source.replace("Internet Movie Database", "IMDb")}</p>
        <p className="text-white font-bold font-mono text-lg">{value}</p>
      </div>
      <span className="text-2xl">{icons[source] || "📊"}</span>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 animate-pulse">
      <div className="h-5 w-16 bg-cinema-card rounded mb-6" />
      <div className="flex gap-8 mb-10">
        <div className="w-56 aspect-[2/3] bg-cinema-card rounded-2xl flex-shrink-0" />
        <div className="flex-1 space-y-4 pt-2">
          <div className="h-4 w-24 bg-cinema-card rounded" />
          <div className="h-12 w-3/4 bg-cinema-card rounded" />
          <div className="h-4 w-1/2 bg-cinema-card rounded" />
          <div className="h-20 w-full bg-cinema-card rounded" />
          <div className="flex gap-3">
            <div className="h-10 w-36 bg-cinema-card rounded-xl" />
            <div className="h-10 w-28 bg-cinema-card rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

function PlusIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
}

function CheckIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
}

function ImdbIcon() {
  return <span className="font-bold text-sm">IMDb</span>;
}
