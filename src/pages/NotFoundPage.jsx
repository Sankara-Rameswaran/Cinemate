import React from "react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 animate-fade-in">
      <p className="font-display text-[8rem] sm:text-[12rem] text-cinema-card leading-none select-none">404</p>
      <h1 className="font-display text-4xl tracking-wider text-white -mt-4 mb-3">SCENE NOT FOUND</h1>
      <p className="text-cinema-muted text-sm max-w-xs mb-8">
        This page has been cut from the final edit. Let's get you back to the main feature.
      </p>
      <Link to="/" className="btn-primary">
        ← Back to Home
      </Link>
    </div>
  );
}
