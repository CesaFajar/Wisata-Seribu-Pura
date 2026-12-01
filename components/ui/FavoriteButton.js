"use client";

import { Heart } from "lucide-react";
import { useUserData } from "@/components/providers/UserDataProvider";

export default function FavoriteButton({
  slug,
  name,
  variant = "icon",
  className = "",
}) {
  const { isFavorite, toggleFavorite } = useUserData();
  const active = isFavorite(slug);

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={() => toggleFavorite(slug)}
        aria-pressed={active}
        className={`flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition ${
          active
            ? "border-rose-200 bg-rose-50 text-rose-600"
            : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
        } ${className}`}
      >
        <Heart size={17} fill={active ? "currentColor" : "none"} />
        {active ? "Tersimpan di Favorit" : "Simpan ke Favorit"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(slug)}
      aria-pressed={active}
      aria-label={
        active
          ? `Hapus ${name || "destinasi"} dari favorit`
          : `Simpan ${name || "destinasi"} ke favorit`
      }
      className={`rounded-full bg-white/95 p-2 shadow-sm transition hover:scale-110 ${
        active ? "text-rose-500" : "text-stone-500 hover:text-rose-500"
      } ${className}`}
    >
      <Heart size={17} fill={active ? "currentColor" : "none"} />
    </button>
  );
}
