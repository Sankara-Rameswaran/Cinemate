import React from "react";

const PRESETS = {
  search: {
    icon: "🎬",
    title: "No movies found",
    desc: "Try different keywords or check your spelling.",
  },
  watchlist: {
    icon: "📋",
    title: "Your watchlist is empty",
    desc: "Start adding movies you want to watch by clicking the bookmark icon.",
  },
  error: {
    icon: "⚠️",
    title: "Something went wrong",
    desc: "Could not load movies. Please try again later.",
  },
  initial: {
    icon: "🔍",
    title: "Search for a movie",
    desc: "Type a title above to discover movies and TV series.",
  },
};

export default function EmptyState({ type = "search", title, desc, action }) {
  const preset = PRESETS[type] || PRESETS.search;
  const displayTitle = title || preset.title;
  const displayDesc = desc || preset.desc;

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
      <div className="text-6xl mb-6 select-none">{preset.icon}</div>
      <h3 className="font-display text-3xl tracking-wide text-white mb-2">{displayTitle}</h3>
      <p className="text-cinema-muted text-sm max-w-xs leading-relaxed">{displayDesc}</p>
      {action && (
        <div className="mt-6">{action}</div>
      )}
    </div>
  );
}
