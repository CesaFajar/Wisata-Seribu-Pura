"use client";

import { useEffect, useState } from "react";
import { Star, Trash2, PencilLine } from "lucide-react";
import { useUserData } from "@/components/providers/UserDataProvider";
import { useAuth } from "@/components/providers/AuthProvider";

const LABELS = ["", "Kurang", "Cukup", "Baik", "Sangat baik", "Luar biasa"];

export function StarRating({ value, onChange, size = 26 }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <div className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          onMouseEnter={() => setHover(n)}
          aria-label={`${n} bintang`}
          aria-pressed={value === n}
          className="rounded p-0.5 transition hover:scale-110"
        >
          <Star
            size={size}
            fill={n <= shown ? "#C69B42" : "none"}
            className={n <= shown ? "text-amber-600" : "text-stone-300"}
          />
        </button>
      ))}
      {shown > 0 && (
        <span className="ml-2 text-sm text-stone-500">{LABELS[shown]}</span>
      )}
    </div>
  );
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export default function ReviewSection({ slug, name }) {
  const { ready, reviews, saveReview, deleteReview } = useUserData();
  const { user } = useAuth();
  const mine = reviews[slug];

  const [editing, setEditing] = useState(false);
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  // Reset form ketika berpindah destinasi / data selesai dimuat.
  useEffect(() => {
    setRating(mine?.rating || 0);
    setText(mine?.text || "");
    setEditing(false);
    setError("");
  }, [slug, ready]); // eslint-disable-line react-hooks/exhaustive-deps

  const submit = (e) => {
    e.preventDefault();
    if (!rating) {
      setError("Pilih jumlah bintang terlebih dahulu.");
      return;
    }
    saveReview(slug, { rating, text });
    setEditing(false);
    setError("");
  };

  const showForm = editing || !mine;

  return (
    <section className="mt-12 border-t border-stone-200 pt-9">
      <h2 className="text-xl font-bold">Ulasan Saya</h2>
      <p className="mt-1 text-sm text-stone-500">
        Catat kesan pribadimu tentang {name}.{" "}
        {user
          ? "Ulasan tersimpan di perangkat ini untuk akunmu."
          : "Ulasan tersimpan di perangkat ini. Login agar tersimpan terpisah per akun."}
      </p>

      {showForm ? (
        <form
          onSubmit={submit}
          className="mt-5 rounded-2xl border border-stone-200 bg-white p-5"
        >
          <StarRating value={rating} onChange={setRating} />
          <label htmlFor={`review-${slug}`} className="sr-only">
            Tulis ulasan
          </label>
          <textarea
            id={`review-${slug}`}
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={500}
            rows={4}
            placeholder="Ceritakan pengalamanmu: waktu terbaik berkunjung, tips, atau hal yang berkesan (opsional)"
            className="mt-4 w-full resize-y rounded-xl border border-stone-200 px-4 py-3 text-sm leading-6 outline-none focus:border-forest"
          />
          <div className="mt-1 text-right text-xs text-stone-400">
            {text.length}/500
          </div>
          {error && (
            <p role="alert" className="mt-2 text-sm text-amber-700">
              {error}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-white hover:bg-lime-900"
            >
              Simpan Ulasan
            </button>
            {mine && (
              <button
                type="button"
                onClick={() => {
                  setRating(mine.rating);
                  setText(mine.text);
                  setEditing(false);
                  setError("");
                }}
                className="rounded-full border border-stone-200 px-6 py-2.5 text-sm font-semibold text-stone-600 hover:bg-stone-50"
              >
                Batal
              </button>
            )}
          </div>
        </form>
      ) : (
        <div className="mt-5 rounded-2xl border border-stone-200 bg-white p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-1" aria-label={`${mine.rating} dari 5 bintang`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    size={18}
                    fill={n <= mine.rating ? "#C69B42" : "none"}
                    className={n <= mine.rating ? "text-amber-600" : "text-stone-300"}
                  />
                ))}
              </div>
              <p className="mt-1 text-xs text-stone-400">
                Diperbarui {formatDate(mine.updatedAt)}
              </p>
            </div>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setEditing(true)}
                aria-label="Ubah ulasan"
                className="rounded-full p-2 text-stone-500 hover:bg-stone-100"
              >
                <PencilLine size={17} />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm("Hapus ulasan ini?")) {
                    deleteReview(slug);
                    setRating(0);
                    setText("");
                  }
                }}
                aria-label="Hapus ulasan"
                className="rounded-full p-2 text-stone-500 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 size={17} />
              </button>
            </div>
          </div>
          {mine.text && (
            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-stone-700">
              {mine.text}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
