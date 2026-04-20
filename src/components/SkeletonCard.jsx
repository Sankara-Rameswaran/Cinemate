import React from "react";

export default function SkeletonCard() {
  return (
    <div className="flex-shrink-0 w-44 sm:w-48">
      {/* Poster skeleton */}
      <div className="w-full aspect-[2/3] rounded-xl shimmer-card" />
      {/* Title skeleton */}
      <div className="mt-2.5 space-y-1.5">
        <div className="h-3 w-full rounded shimmer-card" />
        <div className="h-3 w-2/3 rounded shimmer-card" />
        <div className="h-3 w-1/3 rounded shimmer-card mt-1" />
      </div>
    </div>
  );
}
