import type { PropId } from "../lib/lines";

// Gambar kecil barang di kepala halaman /barang/[slug], gaya sama dengan meja Bagas.
const INK = "#24140c";

const ART: Record<Exclude<PropId, "bagas">, React.ReactNode> = {
  jam: (
    <>
      <circle cx="60" cy="60" r="54" fill="#5a3723" />
      <circle cx="60" cy="60" r="42" fill="#fff6df" strokeWidth="0" />
      <path d="M60 22v7M60 91v7M22 60h7M91 60h7M60 60V30" />
      <path d="M60 60l12 21" strokeWidth="6" />
      <circle cx="60" cy="60" r="4" fill="#bf3f2a" strokeWidth="0" />
    </>
  ),
  mug: (
    <>
      <path d="M82 54c30-5 30 38 0 35" fill="none" strokeWidth="9" />
      <path d="M26 40h58v62q0 10-10 10H36q-10 0-10-10z" fill="#f4ead6" />
      <path d="M28 56h54" stroke="#bf3f2a" strokeWidth="8" />
      <path d="M44 30c-7-9 7-13 0-24M62 30c-7-9 7-13 0-24" stroke="#fff6df" fill="none" />
    </>
  ),
  laptop: (
    <>
      <path d="M22 26h76l6 66H16z" fill="#5d5f66" />
      <circle cx="60" cy="60" r="7" fill="#9a9ca4" strokeWidth="0" />
      <path d="M8 92h104v10H8z" fill="#8b8d95" />
    </>
  ),
  hp: (
    <>
      <rect x="32" y="6" width="56" height="108" rx="10" fill="#33343b" />
      <rect x="40" y="18" width="40" height="80" rx="3" fill="#8fb1cf" strokeWidth="0" />
      <path d="M47 34h26v16H58l-7 7v-7h-4z" fill="#fff6df" strokeWidth="3" />
      <path d="M55 106h10" stroke="#fff6df" />
    </>
  ),
  kalender: (
    <>
      <rect x="14" y="16" width="92" height="94" rx="8" fill="#fff6df" />
      <path d="M14 44V24q0-8 8-8h76q8 0 8 8v20z" fill="#bf3f2a" />
      <path d="M36 8v16M84 8v16" strokeWidth="6" />
      <path d="M40 78l14 14 27-30" fill="none" stroke="#1c6242" strokeWidth="9" />
    </>
  ),
  tanaman: (
    <>
      <path d="M56 80C30 68 24 40 34 24c18 10 26 34 22 56z" fill="#5f8347" />
      <path d="M62 80c22-14 32-38 24-56-18 8-28 32-24 56z" fill="#7b9f58" />
      <path d="M59 78C44 46 48 20 61 6c15 20 14 50-2 72z" fill="#6e924f" />
      <path d="M32 76h56l-9 38H41z" fill="#b4573a" />
    </>
  ),
};

export default function PropArt({ id }: { id: PropId }) {
  if (id === "bagas") {
    // viewBox memotong ruang kosong di sekeliling Bagas (gambar aslinya 576x1032).
    return (
      <svg className="prop-art" viewBox="168 366 254 254" aria-hidden="true">
        <image href="/bagas/lipat-tangan.webp" width="576" height="1032" />
      </svg>
    );
  }
  return (
    <svg className="prop-art" viewBox="0 0 120 120" aria-hidden="true" stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      {ART[id]}
    </svg>
  );
}
