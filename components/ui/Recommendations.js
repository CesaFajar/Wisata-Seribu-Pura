"use client";

import Link from "next/link";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import { destinations } from "@/data/destinations";
import DestinationCard from "@/components/ui/DestinationCard";
import Reveal from "@/components/ui/Reveal";
import { useUserData } from "@/components/providers/UserDataProvider";

/**
 * Rekomendasi personal: jika pengunjung sudah punya favorit, tampilkan destinasi
 * lain dari kategori yang paling sering ia simpan. Jika belum, tampilkan pilihan kurasi.
 */
export default function Recommendations() {
  const { ready, favorites } = useUserData();

  const favItems = favorites
    .map((slug) => destinations.find((d) => d.slug === slug))
    .filter(Boolean);

  let items;
  let eyebrow = "Kurasi tim";
  let title = "Pilihan Kami untuk Kamu";
  let hint = "Simpan destinasi ke favorit, dan rekomendasi akan menyesuaikan seleramu.";

  if (ready && favItems.length) {
    const counts = {};
    favItems.forEach((d) => (counts[d.category] = (counts[d.category] || 0) + 1));
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
    const pool = destinations.filter((d) => !favorites.includes(d.slug));
    items = [...pool]
      .sort(
        (a, b) =>
          (b.category === top) - (a.category === top) ||
          Number(b.rating) - Number(a.rating)
      )
      .slice(0, 4);
    if (items.length) {
      eyebrow = "Berdasarkan favoritmu";
      title = `Karena kamu menyukai ${top}`;
      hint = "Destinasi lain yang mungkin cocok, di luar yang sudah kamu simpan.";
    }
  }
  if (!items || !items.length) items = destinations.slice(0, 4);

  return (
    <section className="container-page py-20">
      <Reveal className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow flex items-center gap-1.5">
            <Sparkles size={13} /> {eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold">{title}</h2>
          <p className="mt-2 text-sm text-stone-500">{hint}</p>
        </div>
        <Compass className="hidden shrink-0 text-forest sm:block" size={30} />
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.slug} delay={i * 80}>
            <DestinationCard item={item} />
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-8 text-center">
        <Link
          href="/destinasi"
          className="inline-flex items-center gap-2 rounded-full border border-forest px-6 py-3 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white"
        >
          Lihat semua destinasi <ArrowRight size={16} />
        </Link>
      </Reveal>
    </section>
  );
}
