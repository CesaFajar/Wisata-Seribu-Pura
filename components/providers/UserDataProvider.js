"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useAuth } from "@/components/providers/AuthProvider";

/**
 * Data personal pengunjung: favorit, rencana perjalanan, dan ulasan.
 * Disimpan di localStorage per akun (uid Firebase) atau "guest" bila belum login,
 * sehingga tidak butuh database tambahan.
 */

const EMPTY = { favorites: [], plan: [], reviews: {} };
const MAX_DAYS = 7;

const UserDataContext = createContext({
  ready: false,
  favorites: [],
  plan: [],
  reviews: {},
  isFavorite: () => false,
  toggleFavorite: () => {},
  inPlan: () => false,
  addToPlan: () => {},
  removeFromPlan: () => {},
  updatePlanItem: () => {},
  movePlanItem: () => {},
  clearPlan: () => {},
  saveReview: () => {},
  deleteReview: () => {},
});

function storageKey(uid) {
  return `wsp:data:${uid || "guest"}`;
}

function readStorage(uid) {
  try {
    const raw = window.localStorage.getItem(storageKey(uid));
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw);
    return {
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      plan: Array.isArray(parsed.plan) ? parsed.plan : [],
      reviews:
        parsed.reviews && typeof parsed.reviews === "object"
          ? parsed.reviews
          : {},
    };
  } catch {
    return EMPTY;
  }
}

export function UserDataProvider({ children }) {
  const { user, loading } = useAuth();
  const uid = user?.uid || null;

  const [data, setData] = useState(EMPTY);
  const [ready, setReady] = useState(false);
  const loadedFor = useRef(undefined);

  // Muat data setiap kali akun berubah (login / logout).
  useEffect(() => {
    if (loading) return;
    setData(readStorage(uid));
    loadedFor.current = uid;
    setReady(true);
  }, [uid, loading]);

  // Simpan setiap perubahan, hanya setelah data akun yang aktif selesai dimuat.
  useEffect(() => {
    if (!ready || loadedFor.current !== uid) return;
    try {
      window.localStorage.setItem(storageKey(uid), JSON.stringify(data));
    } catch {
      /* penyimpanan penuh / diblokir: abaikan */
    }
  }, [data, ready, uid]);

  const toggleFavorite = useCallback((slug) => {
    setData((d) => ({
      ...d,
      favorites: d.favorites.includes(slug)
        ? d.favorites.filter((s) => s !== slug)
        : [slug, ...d.favorites],
    }));
  }, []);

  const addToPlan = useCallback((slug, day = 1) => {
    setData((d) =>
      d.plan.some((p) => p.slug === slug)
        ? d
        : { ...d, plan: [...d.plan, { slug, day, note: "" }] }
    );
  }, []);

  const removeFromPlan = useCallback((slug) => {
    setData((d) => ({ ...d, plan: d.plan.filter((p) => p.slug !== slug) }));
  }, []);

  const updatePlanItem = useCallback((slug, patch) => {
    setData((d) => ({
      ...d,
      plan: d.plan.map((p) => (p.slug === slug ? { ...p, ...patch } : p)),
    }));
  }, []);

  // Geser urutan dalam hari yang sama (dir: -1 naik, +1 turun).
  const movePlanItem = useCallback((slug, dir) => {
    setData((d) => {
      const idx = d.plan.findIndex((p) => p.slug === slug);
      if (idx < 0) return d;
      const day = d.plan[idx].day;
      let j = idx + dir;
      while (j >= 0 && j < d.plan.length && d.plan[j].day !== day) j += dir;
      if (j < 0 || j >= d.plan.length) return d;
      const next = [...d.plan];
      [next[idx], next[j]] = [next[j], next[idx]];
      return { ...d, plan: next };
    });
  }, []);

  const clearPlan = useCallback(() => {
    setData((d) => ({ ...d, plan: [] }));
  }, []);

  const saveReview = useCallback((slug, { rating, text }) => {
    setData((d) => ({
      ...d,
      reviews: {
        ...d.reviews,
        [slug]: {
          rating,
          text: text.trim(),
          updatedAt: new Date().toISOString(),
        },
      },
    }));
  }, []);

  const deleteReview = useCallback((slug) => {
    setData((d) => {
      const reviews = { ...d.reviews };
      delete reviews[slug];
      return { ...d, reviews };
    });
  }, []);

  const value = useMemo(
    () => ({
      ready,
      favorites: data.favorites,
      plan: data.plan,
      reviews: data.reviews,
      isFavorite: (slug) => data.favorites.includes(slug),
      toggleFavorite,
      inPlan: (slug) => data.plan.some((p) => p.slug === slug),
      addToPlan,
      removeFromPlan,
      updatePlanItem,
      movePlanItem,
      clearPlan,
      saveReview,
      deleteReview,
    }),
    [
      ready,
      data,
      toggleFavorite,
      addToPlan,
      removeFromPlan,
      updatePlanItem,
      movePlanItem,
      clearPlan,
      saveReview,
      deleteReview,
    ]
  );

  return (
    <UserDataContext.Provider value={value}>
      {children}
    </UserDataContext.Provider>
  );
}

export function useUserData() {
  return useContext(UserDataContext);
}

export { MAX_DAYS };
