"use client";

import Link from "next/link";
import { CalendarPlus, CalendarCheck } from "lucide-react";
import { useUserData } from "@/components/providers/UserDataProvider";
import { useToast } from "@/components/providers/ToastProvider";

export default function PlanButton({ slug, name, className = "" }) {
  const { inPlan, addToPlan, removeFromPlan } = useUserData();
  const { toast } = useToast();
  const added = inPlan(slug);

  const handleClick = () => {
    if (added) {
      removeFromPlan(slug);
      toast(`${name || "Destinasi"} dihapus dari rencana`);
    } else {
      addToPlan(slug);
      toast(`${name || "Destinasi"} masuk ke rencana`, { href: "/rencana", actionLabel: "Atur" });
    }
  };

  return (
    <div className={className}>
      <button
        type="button"
        onClick={handleClick}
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
