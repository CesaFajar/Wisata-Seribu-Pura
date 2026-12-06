"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, Heart, X } from "lucide-react";
import { destinations } from "@/data/destinations";
import DestinationCard from "@/components/ui/DestinationCard";
import Reveal from "@/components/ui/Reveal";
import { useUserData } from "@/components/providers/UserDataProvider";

const categories = ["Semua", "Pantai", "Pura", "Alam", "Budaya"];

export default function DestinationsPage() {
  const params = useSearchParams();
  const initialCategory = params.get("kategori");
  const [query, setQuery] = useState(params.get("q") || "");
  const [category, setCategory] = useState(categories.includes(initialCategory) ? initialCategory : "Semua");
  const [sort, setSort] = useState("rating");
  const [onlyFav, setOnlyFav] = useState(false);
  const { favorites } = useUserData();

  // Simpan filter di URL agar bisa dibagikan dan tetap ada saat tombol kembali ditekan.
  useEffect(() => {
    const sp = new URLSearchParams();
    if (query.trim()) sp.set("q", query.trim());
    if (category !== "Semua") sp.set("kategori", category);
    const qs = sp.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [query, category]);

  const hasFilter = query.trim() !== "" || category !== "Semua" || onlyFav;
  const resetFilters = () => { setQuery(""); setCategory("Semua"); setOnlyFav(false); };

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
              <option value="rating">Rating tertinggi</option>
              <option value="nama">Nama (A-Z)</option>
            </select>
          </label>
        </div>
        <div className="mb-5 mt-8 flex items-center justify-between gap-3"><p className="text-sm text-stone-500" aria-live="polite">Menampilkan {filtered.length} destinasi</p>{hasFilter && <button onClick={resetFilters} className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-forest hover:bg-stone-100"><X size={15}/>Hapus filter</button>}</div>
        {filtered.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item,i)=><Reveal key={item.slug} delay={(i%3)*80}><DestinationCard item={item} imageHeight="h-56" showDescription/></Reveal>)}
        </div> : <div className="rounded-2xl bg-stone-100 p-12 text-center"><Search className="mx-auto text-stone-400" size={32}/><p className="mt-4 font-semibold">{onlyFav ? "Belum ada favorit yang cocok dengan filter ini." : "Destinasi tidak ditemukan."}</p><p className="mt-1 text-sm text-stone-500">Coba kata kunci atau kategori lain.</p><button onClick={resetFilters} className="mt-5 rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-white hover:bg-lime-900">Hapus semua filter</button></div>}
      </section>
    </main>
  );
}
