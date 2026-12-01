"use client";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Heart } from "lucide-react";
import { destinations } from "@/data/destinations";
import DestinationCard from "@/components/ui/DestinationCard";
import { useUserData } from "@/components/providers/UserDataProvider";

const categories = ["Semua", "Pantai", "Pura", "Alam", "Budaya"];

export default function DestinationsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [sort, setSort] = useState("populer");
  const [onlyFav, setOnlyFav] = useState(false);
  const { favorites } = useUserData();
  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    const list = destinations.filter(item =>
      (category === "Semua" || item.category === category) &&
      (!onlyFav || favorites.includes(item.slug)) &&
      (item.name.toLowerCase().includes(q) || item.location.toLowerCase().includes(q))
    );
    if (sort === "rating") list.sort((a, b) => Number(b.rating) - Number(a.rating));
    if (sort === "nama") list.sort((a, b) => a.name.localeCompare(b.name, "id"));
    return list;
  }, [query, category, sort, onlyFav, favorites]);

  return (
    <main>
      <section className="bg-[#e9e6dc] py-16">
        <div className="container-page">
          <p className="eyebrow">Jelajahi lebih banyak</p>
          <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">Destinasi Wisata di Bali</h1>
          <p className="mt-4 max-w-2xl text-stone-600">Temukan tempat-tempat menarik yang bisa menjadi tujuan perjalananmu berikutnya.</p>
        </div>
      </section>
      <section className="container-page py-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <label className="flex w-full items-center gap-3 rounded-full border border-stone-200 bg-white px-5 py-3 lg:max-w-md">
            <Search size={18} className="text-stone-400"/>
            <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari destinasi wisata..." className="w-full bg-transparent text-sm outline-none"/>
          </label>
          <div className="flex flex-wrap items-center gap-2"><SlidersHorizontal size={17} className="mr-1 text-stone-500"/>{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${category===c?"bg-forest text-white":"bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-100"}`}>{c}</button>)}</div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button onClick={()=>setOnlyFav(v=>!v)} aria-pressed={onlyFav} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${onlyFav?"bg-rose-50 text-rose-600 ring-1 ring-rose-200":"bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-100"}`}><Heart size={15} fill={onlyFav?"currentColor":"none"}/>Favorit saja</button>
          <label className="flex items-center gap-2 text-sm text-stone-500">Urutkan
            <select value={sort} onChange={e=>setSort(e.target.value)} className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm text-stone-700 outline-none focus:border-forest">
              <option value="populer">Populer</option>
              <option value="rating">Rating tertinggi</option>
              <option value="nama">Nama (A-Z)</option>
            </select>
          </label>
        </div>
        <p className="mb-5 mt-8 text-sm text-stone-500">Menampilkan {filtered.length} destinasi</p>
        {filtered.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(item=><DestinationCard key={item.slug} item={item} imageHeight="h-56" showDescription/>)}
        </div> : <div className="rounded-2xl bg-stone-100 p-12 text-center text-stone-500">{onlyFav ? "Belum ada favorit yang cocok dengan filter ini." : "Destinasi tidak ditemukan. Coba kata kunci atau kategori lain."}</div>}
      </section>
    </main>
  );
}
