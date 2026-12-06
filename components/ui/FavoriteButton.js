"use client";

import { Heart } from "lucide-react";
import { useUserData } from "@/components/providers/UserDataProvider";
import { useToast } from "@/components/providers/ToastProvider";

export default function FavoriteButton({
  slug,
  name,
  variant = "icon",
  className = "",
}) {
  const { isFavorite, toggleFavorite } = useUserData();
  const { toast } = useToast();
  const active = isFavorite(slug);

  const handleToggle = () => {
    toggleFavorite(slug);
    toast(
      active
        ? `${name || "Destinasi"} dihapus dari favorit`
        : `${name || "Destinasi"} disimpan ke favorit`,
      active ? undefined : { href: "/favorit", actionLabel: "Lihat" }
    );
  };

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={active}
        className={`flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition ${
          active
            ? "border-rose-200 bg-rose-50 text-rose-600"
            : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
        } ${className}`}
      >
        <Heart key={String(active)} size={17} fill={active ? "currentColor" : "none"} className={active ? "animate-pop" : ""} />
        {active ? "Tersimpan di Favorit" : "Simpan ke Favorit"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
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
      <Heart key={String(active)} size={17} fill={active ? "currentColor" : "none"} className={active ? "animate-pop" : ""} />
    </button>
  );
}
