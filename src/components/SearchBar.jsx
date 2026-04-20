import React, { useRef } from "react";

export default function SearchBar({ value, onChange, onClear, loading }) {
  const inputRef = useRef(null);

  return (
    <div className="relative w-full max-w-2xl">
      {/* Search icon */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-cinema-muted pointer-events-none">
        {loading ? (
          <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" strokeOpacity="0.25"/>
            <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"/>
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
        )}
      </div>

      {/* Input */}
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search for movies, series, episodes..."
        className="w-full bg-cinema-card border border-cinema-border text-white placeholder-cinema-muted 
                   text-sm pl-11 pr-10 py-3.5 rounded-2xl focus:outline-none focus:border-cinema-gold 
                   focus:ring-1 focus:ring-cinema-gold/30 transition-all duration-200 font-body"
      />

      {/* Clear button */}
      {value && (
        <button
          onClick={() => { onClear(); inputRef.current?.focus(); }}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-cinema-border 
                     text-gray-400 hover:text-white hover:bg-cinema-muted flex items-center justify-center 
                     transition-all duration-150"
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      )}
    </div>
  );
}
