"use client";

import Link from "next/link";
import { CalendarPlus, CalendarCheck } from "lucide-react";
import { useUserData } from "@/components/providers/UserDataProvider";

export default function PlanButton({ slug, className = "" }) {
  const { inPlan, addToPlan, removeFromPlan } = useUserData();
  const added = inPlan(slug);

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => (added ? removeFromPlan(slug) : addToPlan(slug))}
        aria-pressed={added}
        className={`flex w-full items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition ${
          added
            ? "border-forest bg-[#e8eddf] text-forest"
            : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
        }`}
      >
        {added ? <CalendarCheck size={17} /> : <CalendarPlus size={17} />}
        {added ? "Ada di Rencana Perjalanan" : "Tambah ke Rencana"}
      </button>
      {added && (
        <Link
          href="/rencana"
          className="mt-2 block text-center text-xs font-semibold text-forest hover:underline"
        >
          Buka rencana perjalanan
        </Link>
      )}
    </div>
  );
}
