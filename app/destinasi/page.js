import { Suspense } from "react";
import DestinationsPage from "@/components/pages/DestinationsPage";

export const metadata = { title: "Destinasi | Wisata Seribu Pura" };

export default function Page() {
  return (
    <Suspense fallback={<main className="container-page py-20 text-sm text-stone-500">Memuat destinasi...</main>}>
      <DestinationsPage />
    </Suspense>
  );
}
