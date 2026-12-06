
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Search,
  Trees,
  UserCircle,
  LogOut,
  Heart,
} from "lucide-react";

import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/components/providers/AuthProvider";
import { useUserData } from "@/components/providers/UserDataProvider";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const { favorites } = useUserData();

  const links = [
    ["Beranda", "/"],
    ["Destinasi", "/destinasi"],
    ["Budaya", "/budaya"],
    ["Rencana", "/rencana"],
    ["Tentang Kami", "/#tentang"],
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (url) =>
    !url.includes("#") && (url === "/" ? pathname === "/" : pathname.startsWith(url));

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setOpen(false);
    } catch (error) {
      console.error("Logout gagal:", error);
      alert("Gagal logout. Silakan coba lagi.");
    }
  };

  return (
    <header className={`sticky top-0 z-50 border-b bg-[#fbfaf7]/95 backdrop-blur transition-shadow duration-300 ${scrolled ? "border-stone-200 shadow-soft" : "border-stone-200/80"}`}>
      <div className="container-page flex h-[76px] items-center justify-between">

        {/* LOGO */}
        <Link
          href="/"
          className="flex items-center gap-2 text-forest"
        >
          <Trees size={29} />
          <span className="text-sm font-extrabold leading-tight text-ink">
            Wisata<br />Seribu Pura
          </span>
        </Link>

        {/* NAVIGASI DESKTOP */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([label, url]) => (
            <Link
              key={label}
              href={url}
              aria-current={isActive(url) ? "page" : undefined}
              className={`relative py-2 text-sm font-medium transition hover:text-forest after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-forest after:transition-transform after:duration-300 ${
                isActive(url)
                  ? "text-forest after:scale-x-100"
                  : "text-stone-600 after:scale-x-0 hover:after:scale-x-100"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* AKSI DESKTOP */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/destinasi"
            aria-label="Cari destinasi"
            className="rounded-full p-2 text-stone-600 hover:bg-stone-100"
          >
            <Search size={18} />
          </Link>

          <Link
            href="/favorit"
            aria-label={`Favorit (${favorites.length})`}
            className="relative rounded-full p-2 text-stone-600 hover:bg-stone-100"
          >
            <Heart size={18} />
            {favorites.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold leading-none text-white">
                {favorites.length}
              </span>
            )}
          </Link>

          {!loading && (
            user ? (
              <>
                <Link
                  href="/profile"
                  className="flex items-center gap-2 rounded-full border border-stone-200 px-4 py-2.5 text-sm font-semibold text-forest hover:bg-stone-100"
                >
                  <UserCircle size={18} />
                  Profil
                </Link>

                <button
                  onClick={handleLogout}
                  className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-lime-900"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-white hover:bg-lime-900"
              >
                Login
              </Link>
            )
          )}
        </div>

        {/* TOMBOL MOBILE */}
        <button
          className="rounded-lg p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* NAVIGASI MOBILE */}
      {open && (
        <nav className="container-page grid animate-fade-in gap-1 pb-5 md:hidden">
          {links.map(([label, url]) => (
            <Link
              onClick={() => setOpen(false)}
              key={label}
              href={url}
              aria-current={isActive(url) ? "page" : undefined}
              className={`rounded-lg px-3 py-3 text-sm hover:bg-stone-100 ${isActive(url) ? "bg-[#e8eddf] font-semibold text-forest" : ""}`}
            >
              {label}
            </Link>
          ))}
          <Link
            onClick={() => setOpen(false)}
            href="/favorit"
            className="flex items-center justify-between rounded-lg px-3 py-3 text-sm hover:bg-stone-100"
          >
            Favorit
            {favorites.length > 0 && (
              <span className="rounded-full bg-rose-500 px-2 py-0.5 text-xs font-bold text-white">
                {favorites.length}
              </span>
            )}
          </Link>

          {!loading && (
            user ? (
              <>
                <Link
                  onClick={() => setOpen(false)}
                  href="/profile"
                  className="mt-2 flex items-center justify-center gap-2 rounded-full border border-stone-200 px-4 py-3 text-sm font-semibold text-forest"
                >
                  <UserCircle size={18} />
                  Profil
                </Link>

                <button
                  onClick={handleLogout}
                  className="rounded-full bg-forest px-4 py-3 text-sm font-semibold text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                onClick={() => setOpen(false)}
                href="/login"
                className="mt-2 rounded-full bg-forest px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Login
              </Link>
            )
          )}
        </nav>
      )}
    </header>
  );
}
