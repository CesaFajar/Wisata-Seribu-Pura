"use client";

import Link from "next/link";
import { MapPin, Star, ArrowUpRight } from "lucide-react";
import FavoriteButton from "@/components/ui/FavoriteButton";
import { useUserData } from "@/components/providers/UserDataProvider";

export default function DestinationCard({ item, imageHeight = "h-52", showDescription = false }) {
  const { reviews } = useUserData();
  const myReview = reviews[item.slug];

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <Link
        href={`/destinasi/${item.slug}`}
        className="block"
        aria-label={`Lihat ${item.name}`}
      >
        <div className={`relative overflow-hidden ${imageHeight}`}>
          <div
            className="image-cover absolute inset-0 transition duration-700 ease-out group-hover:scale-110"
            style={{ backgroundImage: `url(${item.image})` }}
          />
          <div className="card-shade absolute inset-0 opacity-70 transition group-hover:opacity-100" />
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-forest backdrop-blur">
            {item.category}
          </span>
          <span className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-forest opacity-0 shadow transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={17} />
          </span>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-bold transition group-hover:text-forest">{item.name}</h3>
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
