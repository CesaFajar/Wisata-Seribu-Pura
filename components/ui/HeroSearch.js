"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const term = q.trim();
    router.push(term ? `/destinasi?q=${encodeURIComponent(term)}` : "/destinasi");
  };

  return (
    <form
      onSubmit={submit}
      role="search"
      className="mt-8 flex w-full max-w-xl items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-lift"
    >
      <Search size={18} className="shrink-0 text-stone-400" />
      <label htmlFor="hero-search" className="sr-only">Cari destinasi</label>
      <input
        id="hero-search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Cari pura, pantai, atau daerah..."
        className="w-full bg-transparent px-1 py-2.5 text-sm text-ink outline-none placeholder:text-stone-400"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-lime-900"
      >
        Cari
      </button>
    </form>
  );
}
