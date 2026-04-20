import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { WatchlistProvider } from "./utils/WatchlistContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import MovieDetailPage from "./pages/MovieDetailPage";
import WatchlistPage from "./pages/WatchlistPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter>
      <WatchlistProvider>
        <div className="min-h-screen flex flex-col bg-cinema-black text-white font-body">
          <Navbar />
          <main className="flex-1 py-6 sm:py-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/movie/:id" element={<MovieDetailPage />} />
              <Route path="/watchlist" element={<WatchlistPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </WatchlistProvider>
    </BrowserRouter>
  );
}
