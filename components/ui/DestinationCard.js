"use client";

import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import FavoriteButton from "@/components/ui/FavoriteButton";
import { useUserData } from "@/components/providers/UserDataProvider";

export default function DestinationCard({ item, imageHeight = "h-52", showDescription = false }) {
  const { reviews } = useUserData();
  const myReview = reviews[item.slug];

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <Link
        href={`/destinasi/${item.slug}`}
        className="block"
        aria-label={`Lihat ${item.name}`}
      >
        <div
          className={`image-cover relative ${imageHeight}`}
          style={{ backgroundImage: `url(${item.image})` }}
        >
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-forest">
            {item.category}
          </span>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-bold group-hover:text-forest">{item.name}</h3>
            <span className="flex shrink-0 items-center gap-1 text-sm">
              <Star size={14} fill="#C69B42" className="text-amber-600" />
              {item.rating}
            </span>
          </div>
          <p className="mt-2 flex items-center gap-1 text-sm text-stone-500">
            <MapPin size={14} />
            {item.location}
          </p>
          {showDescription && (
            <p className="mt-3 line-clamp-2 text-sm leading-6 text-stone-600">
              {item.description}
            </p>
          )}
          {myReview && (
            <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
              <Star size={12} fill="currentColor" /> Ulasanmu: {myReview.rating}/5
            </p>
          )}
        </div>
      </Link>
      <FavoriteButton
        slug={item.slug}
        name={item.name}
        className="absolute right-3 top-3"
      />
    </article>
  );
}
