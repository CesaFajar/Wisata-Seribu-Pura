import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Flower2,
  Landmark,
  Mountain,
  Waves,
  Heart,
  Map,
} from "lucide-react";
import { destinations } from "@/data/destinations";
import { siteImages } from "@/data/site-images";
import HeroSearch from "@/components/ui/HeroSearch";
import Recommendations from "@/components/ui/Recommendations";
import Reveal from "@/components/ui/Reveal";

const categoryMeta = [
  { name: "Pura", icon: Landmark, tagline: "Tempat suci & arsitektur" },
  { name: "Pantai", icon: Waves, tagline: "Laut, tebing, dan senja" },
  { name: "Alam", icon: Mountain, tagline: "Sawah, danau, air terjun" },
  { name: "Budaya", icon: Flower2, tagline: "Desa & tradisi hidup" },
];

export default function HomePage() {
  const categories = categoryMeta.map((c) => {
    const items = destinations.filter((d) => d.category === c.name);
    return { ...c, count: items.length, image: items[0]?.image };
  });

  return (
    <main>
      {/* HERO */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden bg-stone-900">
        <div
          className="image-cover absolute inset-0 animate-slow-zoom"
          style={{ backgroundImage: `url(${siteImages.homeBanner})` }}
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="container-page relative z-10 py-24 text-white">
          <p className="mb-5 animate-fade-up text-xs font-bold uppercase tracking-[.28em] text-amber-100">
            Jelajahi keindahan Bali
          </p>
          <h1
            className="max-w-2xl animate-fade-up text-5xl font-extrabold leading-[1.08] md:text-7xl"
            style={{ animationDelay: "120ms" }}
          >
            Temukan Destinasi Wisata Impian Anda
          </h1>
          <p
            className="mt-6 max-w-xl animate-fade-up text-base leading-7 text-white/85 md:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            Dari pantai yang memukau hingga pura yang penuh makna, temukan pengalaman perjalanan yang tak terlupakan bersama Wisata Seribu Pura.
          </p>
          <div className="animate-fade-up" style={{ animationDelay: "360ms" }}>
            <HeroSearch />
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-white/70">Cepat:</span>
              {categoryMeta.map((c) => (
                <Link
                  key={c.name}
                  href={`/destinasi?kategori=${c.name}`}
                  className="rounded-full border border-white/40 px-4 py-1.5 font-medium text-white transition hover:bg-white hover:text-forest"
                >
                  {c.name}
                </Link>
              ))}
              <Link
                href="/rencana"
                className="ml-1 inline-flex items-center gap-1.5 font-semibold text-amber-100 hover:underline"
              >
                <CalendarDays size={15} /> Susun rencana
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* KATEGORI */}
      <section className="container-page py-20">
        <Reveal className="mb-8">
          <p className="eyebrow">Mulai dari minatmu</p>
          <h2 className="mt-2 text-3xl font-bold">Jelajahi per Kategori</h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal key={c.name} delay={i * 80}>
                <Link
                  href={`/destinasi?kategori=${c.name}`}
                  className="group relative block h-56 overflow-hidden rounded-2xl"
                >
                  <div
                    className="image-cover absolute inset-0 transition duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${c.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/5" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <Icon size={22} className="mb-2 text-amber-100" />
                    <h3 className="text-xl font-bold">{c.name}</h3>
                    <p className="mt-0.5 flex items-center justify-between text-sm text-white/80">
                      <span>{c.tagline}</span>
                      <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold backdrop-blur">
                        {c.count}
                      </span>
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* BUDAYA */}
      <section className="bg-[#eeece2] py-16">
        <div className="container-page grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <div
              className="image-cover min-h-[330px] rounded-3xl shadow-soft"
              style={{ backgroundImage: `url(${siteImages.homeCulture})` }}
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">Rich culture & heritage</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight">Lebih dari Sekadar Wisata</h2>
            <p className="mt-4 leading-7 text-stone-600">
              Bali bukan hanya tentang alam. Tradisi, upacara, pura, dan kesenian menjadi bagian dari kehidupan masyarakat yang menarik untuk dikenal dan dihargai.
            </p>
            <Link
              href="/budaya"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-forest px-5 py-3 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white"
            >
              Kenali Budaya Bali <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* REKOMENDASI PERSONAL */}
      <Recommendations />

      {/* CARA MEMAKAI */}
      <section className="bg-forest py-16 text-white">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <p className="eyebrow !text-amber-100">Rencanakan dengan tenang</p>
            <h2 className="mt-3 text-3xl font-bold">Simpan, susun, lalu berangkat</h2>
            <p className="mt-3 leading-7 text-white/80">
              Tanpa pemesanan atau pembayaran. Kumpulkan tempat yang kamu suka, atur per hari, dan bawa rencananya bersamamu.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              [Map, "Jelajahi", "Cari dan saring destinasi menurut kategori atau daerah.", "/destinasi", "Buka destinasi"],
              [Heart, "Simpan favorit", "Tekan ikon hati pada tempat yang menarik untuk dikoleksi.", "/favorit", "Lihat favorit"],
              [CalendarDays, "Susun rencana", "Atur urutan per hari, beri catatan, lalu salin untuk dibagikan.", "/rencana", "Buat rencana"],
            ].map(([Icon, title, text, href, cta], i) => (
              <Reveal key={title} delay={i * 100}>
                <Link
                  href={href}
                  className="group block h-full rounded-2xl border border-white/15 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/75">{text}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-100">
                    {cta}
                    <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
