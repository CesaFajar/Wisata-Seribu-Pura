"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CalendarDays,
  Check,
  Copy,
  MapPin,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { destinations } from "@/data/destinations";
import {
  MAX_DAYS,
  useUserData,
} from "@/components/providers/UserDataProvider";

function buildText(plan, numDays) {
  const lines = ["Rencana Perjalanan Bali - Wisata Seribu Pura", ""];
  for (let day = 1; day <= numDays; day++) {
    const items = plan.filter((p) => p.day === day);
    if (!items.length) continue;
    lines.push(`Hari ${day}`);
    items.forEach((p, i) => {
      const d = destinations.find((x) => x.slug === p.slug);
      if (!d) return;
      lines.push(`${i + 1}. ${d.name} (${d.location})${p.note ? ` - ${p.note}` : ""}`);
      lines.push(`   ${d.map}`);
    });
    lines.push("");
  }
  return lines.join("\n").trim();
}

export default function PlanPage() {
  const {
    ready,
    plan,
    addToPlan,
    removeFromPlan,
    updatePlanItem,
    movePlanItem,
    clearPlan,
  } = useUserData();

  const [chosenDays, setChosenDays] = useState(1);
  const [copied, setCopied] = useState(false);

  const usedDays = plan.reduce((m, p) => Math.max(m, p.day), 1);
  const numDays = Math.min(MAX_DAYS, Math.max(chosenDays, usedDays));

  // Setelah data termuat, tampilkan jumlah hari sesuai rencana tersimpan.
  useEffect(() => {
    if (ready) setChosenDays((c) => Math.max(c, usedDays));
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps

  const available = destinations.filter((d) => !plan.some((p) => p.slug === d.slug));

  const copyPlan = async () => {
    try {
      await navigator.clipboard.writeText(buildText(plan, numDays));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.alert("Tidak dapat menyalin. Salin manual dari daftar di halaman ini.");
    }
  };

  const removeDay = (day) => {
    // Hapus hari kosong terakhir saja agar nomor hari tidak bergeser.
    if (day === numDays && numDays > 1) setChosenDays(numDays - 1);
  };

  return (
    <main>
      <section className="bg-[#e9e6dc] py-16">
        <div className="container-page">
          <p className="eyebrow">Susun perjalananmu</p>
          <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">Rencana Perjalanan</h1>
          <p className="mt-4 max-w-2xl text-stone-600">
            Atur destinasi per hari, tambahkan catatan, lalu salin rencanamu untuk dibagikan.
            Tidak ada pemesanan atau pembayaran, murni perencanaan.
          </p>
        </div>
      </section>

      <section className="container-page py-12">
        {!ready ? (
          <p className="text-sm text-stone-500">Memuat rencana...</p>
        ) : (
          <>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-stone-500">
                {plan.length} destinasi dalam {numDays} hari
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={copyPlan}
                  disabled={!plan.length}
                  className="flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-lime-900 disabled:opacity-40"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "Tersalin" : "Salin Rencana"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (plan.length && window.confirm("Kosongkan seluruh rencana?")) {
                      clearPlan();
                      setChosenDays(1);
                    }
                  }}
                  disabled={!plan.length}
                  className="flex items-center gap-2 rounded-full border border-stone-200 px-5 py-2.5 text-sm font-semibold text-stone-600 hover:bg-stone-50 disabled:opacity-40"
                >
                  <Trash2 size={16} /> Kosongkan
                </button>
              </div>
            </div>

            <div className="grid gap-6">
              {Array.from({ length: numDays }, (_, i) => i + 1).map((day) => {
                const items = plan.filter((p) => p.day === day);
                return (
                  <section
                    key={day}
                    className="rounded-2xl border border-stone-200 bg-white p-5 md:p-6"
                    aria-labelledby={`day-${day}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h2 id={`day-${day}`} className="flex items-center gap-2 text-lg font-bold">
                        <CalendarDays size={19} className="text-forest" /> Hari {day}
                      </h2>
                      {!items.length && day === numDays && numDays > 1 && (
                        <button
                          type="button"
                          onClick={() => removeDay(day)}
                          className="flex items-center gap-1 text-xs font-semibold text-stone-500 hover:text-red-600"
                        >
                          <X size={14} /> Hapus hari
                        </button>
                      )}
                    </div>

                    {items.length ? (
                      <ol className="mt-4 grid gap-3">
                        {items.map((p, idx) => {
                          const d = destinations.find((x) => x.slug === p.slug);
                          if (!d) return null;
                          return (
                            <li key={p.slug} className="rounded-xl bg-stone-50 p-3 sm:p-4">
                              <div className="flex gap-4">
                                <div
                                  className="hidden h-20 w-24 shrink-0 rounded-lg image-cover sm:block"
                                  style={{ backgroundImage: `url(${d.image})` }}
                                />
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                      <Link
                                        href={`/destinasi/${d.slug}`}
                                        className="font-bold hover:text-forest"
                                      >
                                        {idx + 1}. {d.name}
                                      </Link>
                                      <p className="mt-0.5 flex items-center gap-1 text-xs text-stone-500">
                                        <MapPin size={12} /> {d.location} · {d.category}
                                      </p>
                                    </div>
                                    <div className="flex shrink-0 items-center">
                                      <button
                                        type="button"
                                        onClick={() => movePlanItem(p.slug, -1)}
                                        aria-label={`Naikkan ${d.name}`}
                                        className="rounded-full p-1.5 text-stone-500 hover:bg-stone-200"
                                      >
                                        <ArrowUp size={16} />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => movePlanItem(p.slug, 1)}
                                        aria-label={`Turunkan ${d.name}`}
                                        className="rounded-full p-1.5 text-stone-500 hover:bg-stone-200"
                                      >
                                        <ArrowDown size={16} />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => removeFromPlan(p.slug)}
                                        aria-label={`Hapus ${d.name} dari rencana`}
                                        className="rounded-full p-1.5 text-stone-500 hover:bg-red-50 hover:text-red-600"
                                      >
                                        <Trash2 size={16} />
                                      </button>
                                    </div>
                                  </div>
                                  <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                                    <input
                                      value={p.note}
                                      onChange={(e) => updatePlanItem(p.slug, { note: e.target.value })}
                                      maxLength={140}
                                      placeholder="Catatan (mis. berangkat pagi, bawa sarung)"
                                      aria-label={`Catatan untuk ${d.name}`}
                                      className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm outline-none focus:border-forest"
                                    />
                                    <select
                                      value={p.day}
                                      onChange={(e) => updatePlanItem(p.slug, { day: Number(e.target.value) })}
                                      aria-label={`Pindahkan ${d.name} ke hari`}
                                      className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm outline-none focus:border-forest"
                                    >
                                      {Array.from({ length: numDays }, (_, k) => k + 1).map((n) => (
                                        <option key={n} value={n}>Hari {n}</option>
                                      ))}
                                    </select>
                                  </div>
                                </div>
                              </div>
                            </li>
                          );
                        })}
                      </ol>
                    ) : (
                      <p className="mt-4 rounded-xl border border-dashed border-stone-300 p-5 text-center text-sm text-stone-400">
                        Belum ada destinasi di hari ini.
                      </p>
                    )}

                    {available.length > 0 && (
                      <div className="mt-4">
                        <label htmlFor={`add-${day}`} className="sr-only">
                          Tambah destinasi ke Hari {day}
                        </label>
                        <div className="flex items-center gap-2">
                          <Plus size={16} className="text-forest" />
                          <select
                            id={`add-${day}`}
                            value=""
                            onChange={(e) => e.target.value && addToPlan(e.target.value, day)}
                            className="w-full max-w-xs rounded-full border border-stone-200 bg-white px-4 py-2 text-sm outline-none focus:border-forest"
                          >
                            <option value="">Tambah destinasi...</option>
                            {available.map((d) => (
                              <option key={d.slug} value={d.slug}>
                                {d.name} — {d.location}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}
                  </section>
                );
              })}
            </div>

            {numDays < MAX_DAYS && (
              <button
                type="button"
                onClick={() => setChosenDays(numDays + 1)}
                className="mt-6 flex items-center gap-2 rounded-full border border-forest px-5 py-2.5 text-sm font-semibold text-forest hover:bg-forest hover:text-white"
              >
                <Plus size={16} /> Tambah Hari
              </button>
            )}

            {!plan.length && (
              <p className="mt-8 text-sm text-stone-500">
                Belum punya ide? Lihat{" "}
                <Link href="/favorit" className="font-semibold text-forest hover:underline">
                  favoritmu
                </Link>{" "}
                atau{" "}
                <Link href="/destinasi" className="inline-flex items-center gap-1 font-semibold text-forest hover:underline">
                  jelajahi destinasi <ArrowRight size={14} />
                </Link>
                .
              </p>
            )}
          </>
        )}
      </section>
    </main>
  );
}
