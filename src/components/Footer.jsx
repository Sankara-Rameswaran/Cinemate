import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-cinema-border bg-cinema-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-cinema-gold flex items-center justify-center">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M7 4v16M17 4v16M3 8h4M17 8h4M3 12h18M3 16h4M17 16h4" stroke="#080808" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="font-display text-xl tracking-wider text-white">CINEMATE</span>
          </div>

          <div className="flex items-center gap-6 text-sm text-cinema-muted">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <Link to="/search" className="hover:text-white transition-colors">Discover</Link>
            <Link to="/watchlist" className="hover:text-white transition-colors">Watchlist</Link>
          </div>

          <div className="text-xs text-cinema-muted text-center">
            <p>Powered by <a href="https://www.omdbapi.com" target="_blank" rel="noreferrer" className="text-cinema-gold hover:underline">OMDb API</a></p>
            <p className="mt-1">© {new Date().getFullYear()} Cinemate</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
