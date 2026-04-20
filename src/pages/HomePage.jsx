import React, { useState, useEffect } from "react";
import HeroSection from "../components/HeroSection";
import MovieRow from "../components/MovieRow";
import { fetchMoviesByIds, TRENDING_IDS, FEATURED_IDS, CLASSIC_IDS } from "../services/api";

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [trending, setTrending] = useState([]);
  const [classics, setClassics] = useState([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [loadingTrending, setLoadingTrending] = useState(true);
  const [loadingClassics, setLoadingClassics] = useState(true);

  useEffect(() => {
    fetchMoviesByIds(FEATURED_IDS)
      .then(setFeatured)
      .catch(console.error)
      .finally(() => setLoadingFeatured(false));

    fetchMoviesByIds(TRENDING_IDS)
      .then(setTrending)
      .catch(console.error)
      .finally(() => setLoadingTrending(false));

    fetchMoviesByIds(CLASSIC_IDS)
      .then(setClassics)
      .catch(console.error)
      .finally(() => setLoadingClassics(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 animate-fade-in">
      {/* Hero */}
      <HeroSection movies={featured} />

      {/* Trending */}
      <MovieRow
        title="TRENDING NOW"
        subtitle="Most popular films this season"
        movies={trending}
        loading={loadingTrending}
      />

      {/* All-time Classics */}
      <MovieRow
        title="ALL-TIME CLASSICS"
        subtitle="Cinema's greatest masterpieces"
        movies={classics}
        loading={loadingClassics}
      />

      {/* Featured again as a row */}
      <MovieRow
        title="CRITICALLY ACCLAIMED"
        subtitle="Films that defined a generation"
        movies={featured}
        loading={loadingFeatured}
      />
    </div>
  );
}
