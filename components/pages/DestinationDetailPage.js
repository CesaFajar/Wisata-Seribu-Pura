import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Star, Clock, Ticket, ChevronRight, ExternalLink } from "lucide-react";
import { destinations } from "@/data/destinations";
import FavoriteButton from "@/components/ui/FavoriteButton";
import PlanButton from "@/components/ui/PlanButton";
import ShareButton from "@/components/ui/ShareButton";
import ReviewSection from "@/components/ui/ReviewSection";
import DestinationCard from "@/components/ui/DestinationCard";
import Reveal from "@/components/ui/Reveal";

export default function DestinationDetailPage({ slug }) {
  const item = destinations.find((d) => d.slug === slug);
  if (!item) notFound();

  // Destinasi serupa: kategori sama dulu, lalu sisanya berdasarkan rating.
  const related = destinations
    .filter((d) => d.slug !== item.slug)
    .sort(
      (a, b) =>
        (b.category === item.category) - (a.category === item.category) ||
        Number(b.rating) - Number(a.rating)
    )
    .slice(0, 3);

  return (
    <main className="container-page py-8 md:py-10">
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-stone-500">
        <Link href="/" className="hover:text-forest">Beranda</Link>
        <ChevronRight size={14} />
        <Link href="/destinasi" className="hover:text-forest">Destinasi</Link>
        <ChevronRight size={14} />
        <span className="font-semibold text-ink">{item.name}</span>
      </nav>

      {/* HERO FOTO DENGAN JUDUL */}
      <div className="relative animate-fade-up overflow-hidden rounded-3xl">
        <div
          className="image-cover h-[380px] md:h-[520px]"
          style={{ backgroundImage: `url(${item.image})` }}
        />
        <div className="detail-shade absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
          <span className="rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-forest backdrop-blur">
            {item.category}
          </span>
          <h1 className="mt-4 text-4xl font-extrabold md:text-6xl">{item.name}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-white/90">
            <span className="flex items-center gap-1.5"><MapPin size={17} />{item.location}, Bali</span>
            <span className="flex items-center gap-1.5">
              <Star size={16} fill="#E7B84F" className="text-amber-300" />{item.rating}
            </span>
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px]">
        <div>
          <Reveal>
            <h2 className="text-xl font-bold">Tentang Tempat Ini</h2>
            <p className="mt-3 max-w-3xl leading-8 text-stone-600">{item.description}</p>
          </Reveal>
          <Reveal className="mt-9 rounded-2xl bg-[#f1f4ec] p-6">
            <h2 className="text-lg font-bold">Informasi Kunjungan</h2>
            <p className="mt-2 leading-7 text-stone-600">
              Hormati aturan setempat, gunakan pakaian yang sopan ketika memasuki area suci, dan jaga kebersihan lingkungan selama berkunjung.
            </p>
          </Reveal>
          <ReviewSection slug={item.slug} name={item.name} />
        </div>

        <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-6 shadow-soft lg:sticky lg:top-24">
          <div className="flex items-center justify-between">
            <span className="font-semibold">Informasi singkat</span>
            <span className="flex items-center gap-1 text-sm">
              <Star size={14} fill="#C69B42" className="text-amber-600" />{item.rating}
            </span>
          </div>
          <div className="mt-6 space-y-5 text-sm text-stone-600">
            <p className="flex gap-3"><MapPin className="shrink-0 text-forest" size={18} />{item.location}</p>
            <p className="flex gap-3"><Clock className="shrink-0 text-forest" size={18} />Periksa jam kunjungan sebelum berangkat</p>
            <p className="flex gap-3"><Ticket className="shrink-0 text-forest" size={18} />Harga tiket mengikuti ketentuan pengelola</p>
          </div>
          <a
            href={item.map}
            target="_blank"
            rel="noreferrer"
            className="mt-7 flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-lime-900"
          >
            Lihat Lokasi di Peta <ExternalLink size={15} />
          </a>
          <div className="mt-3 grid gap-3">
            <FavoriteButton slug={item.slug} name={item.name} variant="full" className="w-full" />
            <PlanButton slug={item.slug} name={item.name} />
            <ShareButton title={item.name} className="w-full" />
          </div>
        </aside>
      </div>

      {/* DESTINASI SERUPA */}
      <section className="mt-20 border-t border-stone-200 pt-12">
        <Reveal>
          <p className="eyebrow">Lanjutkan menjelajah</p>
          <h2 className="mt-2 text-2xl font-bold">Destinasi Lainnya</h2>
        </Reveal>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((d, i) => (
            <Reveal key={d.slug} delay={i * 80}>
              <DestinationCard item={d} />
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
