"use client";

import { Share2 } from "lucide-react";
import { useToast } from "@/components/providers/ToastProvider";

export default function ShareButton({ title, className = "" }) {
  const { toast } = useToast();

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast("Tautan disalin ke clipboard");
    } catch (err) {
      if (err?.name !== "AbortError") toast("Tidak dapat membagikan tautan");
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className={`flex items-center justify-center gap-2 rounded-full border border-stone-200 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-50 ${className}`}
    >
      <Share2 size={16} /> Bagikan
    </button>
  );
}
