"use client";

import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { destinations } from "@/data/destinations";
import DestinationCard from "@/components/ui/DestinationCard";
import { useUserData } from "@/components/providers/UserDataProvider";

export default function FavoritesPage() {
  const { ready, favorites } = useUserData();
  const items = favorites
    .map((slug) => destinations.find((d) => d.slug === slug))
    .filter(Boolean);

  return (
    <main>
      <section className="bg-[#e9e6dc] py-16">
        <div className="container-page">
          <p className="eyebrow">Koleksi pribadi</p>
          <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">Destinasi Favorit</h1>
          <p className="mt-4 max-w-2xl text-stone-600">
            Tempat-tempat yang kamu simpan untuk dikunjungi nanti.
          </p>
        </div>
      </section>

      <section className="container-page py-12">
        {!ready ? (
          <p className="text-sm text-stone-500">Memuat favorit...</p>
        ) : items.length ? (
          <>
            <p className="mb-5 text-sm text-stone-500">{items.length} destinasi tersimpan</p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <DestinationCard key={item.slug} item={item} imageHeight="h-56" showDescription />
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-2xl bg-stone-100 p-12 text-center">
            <Heart className="mx-auto text-stone-400" size={34} />
            <h2 className="mt-4 text-lg font-bold">Belum ada favorit</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone-500">
              Tekan ikon hati pada destinasi yang menarik untuk menyimpannya di sini.
            </p>
            <Link
              href="/destinasi"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white hover:bg-lime-900"
            >
              Jelajahi Destinasi <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
