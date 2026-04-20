import React, { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import SkeletonCard from "../components/SkeletonCard";
import EmptyState from "../components/EmptyState";
import { useDebounce } from "../hooks/useDebounce";
import { searchMovies } from "../services/api";

const TYPE_FILTERS = [
  { value: "", label: "All" },
  { value: "movie", label: "Movies" },
  { value: "series", label: "Series" },
  { value: "episode", label: "Episodes" },
];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [typeFilter, setTypeFilter] = useState("");
  const [results, setResults] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(!!initialQuery);

  const debouncedQuery = useDebounce(query, 450);

  // Sync URL param on debounced change
  useEffect(() => {
    if (debouncedQuery.trim()) {
      setSearchParams({ q: debouncedQuery.trim() });
    } else {
      setSearchParams({});
    }
  }, [debouncedQuery, setSearchParams]);

  const doSearch = useCallback(async (q, pg, type) => {
    if (!q.trim()) {
      setResults([]);
      setTotalResults(0);
      setError(null);
      setHasSearched(false);
      return;
    }
    setLoading(true);
    setError(null);
    setHasSearched(true);
    try {
      const data = await searchMovies(q, pg, type);
      if (pg === 1) {
        setResults(data.Search || []);
      } else {
        setResults((prev) => [...prev, ...(data.Search || [])]);
      }
      setTotalResults(parseInt(data.totalResults) || 0);
    } catch (err) {
      setError(err.message || "Search failed. Please try again.");
      if (pg === 1) setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Search when debounced query or filter changes
  useEffect(() => {
    setPage(1);
    doSearch(debouncedQuery, 1, typeFilter);
  }, [debouncedQuery, typeFilter, doSearch]);

  function loadMore() {
    const nextPage = page + 1;
    setPage(nextPage);
    doSearch(debouncedQuery, nextPage, typeFilter);
  }

  const hasMore = results.length < totalResults;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-4xl sm:text-5xl tracking-wider text-white mb-2">DISCOVER</h1>
        <p className="text-cinema-muted text-sm">Search millions of movies and TV series</p>
      </div>

      {/* Search bar */}
      <div className="mb-6">
        <SearchBar
          value={query}
          onChange={setQuery}
          onClear={() => { setQuery(""); setResults([]); setHasSearched(false); }}
          loading={loading}
        />
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 mb-8 flex-wrap">
        <span className="text-cinema-muted text-xs uppercase tracking-widest mr-1">Type:</span>
        {TYPE_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setTypeFilter(f.value)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all duration-200
              ${typeFilter === f.value
                ? "bg-cinema-gold text-cinema-black border-cinema-gold"
                : "border-cinema-border text-gray-400 hover:border-cinema-muted hover:text-white"
              }`}
          >
            {f.label}
          </button>
        ))}
        {totalResults > 0 && (
          <span className="ml-auto text-cinema-muted text-xs font-mono">
            {totalResults.toLocaleString()} results
          </span>
        )}
      </div>

      {/* Results */}
      {!hasSearched ? (
        <EmptyState type="initial" />
      ) : error ? (
        <EmptyState
          type="search"
          title="No results found"
          desc={error}
        />
      ) : loading && page === 1 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : results.length === 0 ? (
        <EmptyState type="search" />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
            {results.map((movie, i) => (
              <MovieCard key={`${movie.imdbID}-${i}`} movie={movie} index={i} />
            ))}
          </div>

          {/* Load more */}
          {hasMore && (
            <div className="flex justify-center mt-10">
              <button
                onClick={loadMore}
                disabled={loading}
                className="btn-ghost min-w-[160px] flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" strokeOpacity="0.25"/>
                      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"/>
                    </svg>
                    Loading...
                  </>
                ) : (
                  `Load More (${totalResults - results.length} left)`
                )}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
