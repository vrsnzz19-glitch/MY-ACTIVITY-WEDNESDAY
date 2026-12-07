"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsFavorite((favorite) => !favorite)}
      className="rounded-md border border-gray-300 px-4 py-2"
      aria-pressed={isFavorite}
    >
      {isFavorite ? "Favorited" : "Add to favorites"}
    </button>
  );
}
