"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { POSE_IDS, type PoseId } from "../lib/poses";
import { playLine, playSound, playVoice, setSoundEnabled, unlockSound } from "../lib/sound";
import { KALIMAT_SAKTI, POSE_LINES, REACTIONS, greeting, type PropId, type Reaction } from "../lib/lines";
import Link from "next/link";
import { SocialLinks, SoundIcon } from "./Icons";
import Thumb from "./Thumb";
import { groupByProp, type Product } from "../lib/shop";
import { track } from "../lib/analytics";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

// Mengetik kalimat di balon. Bila ada klip Koda, kecepatan ketik mengikuti durasi klip;
// bila tidak, tiap huruf diberi gumaman.
const useTyped = (text: string, bump: number) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    setCount(0);
    if (!text) return;
    const duration = playLine(text);
    const step = duration ? Math.max(18, Math.min(70, (duration * 900) / text.length)) : 22;
    let index = 0;
    const timer = setInterval(() => {
      if (index >= text.length) {
        clearInterval(timer);
        return;
      }
      if (!duration && index % 2 === 0) playVoice(text[index]);
      index += 1;
      setCount(index);
    }, step);
    return () => clearInterval(timer);
  }, [text, bump]);
  return text.slice(0, count);
};

export default function Experience({ products = [] }: { products?: Product[] }) {
  const [pose, setPose] = useState<PoseId>("lipat-tangan");
  const [line, setLine] = useState("");
  const [bump, setBump] = useState(0);
  const [refused, setRefused] = useState(0);
  const [sound, setSound] = useState(true);
  const [deal, setDeal] = useState<Product | null>(null);
  const [mood, setMood] = useState(1);
  const cursor = useRef<Record<string, number>>({});
  const typed = useTyped(line, bump);
  const groups = useMemo(() => groupByProp(products), [products]);
  const dealCount = deal ? (groups.get(deal.prop)?.length ?? 0) : 0;

  const react = useCallback((reaction: Reaction, product: Product | null = null) => {
    setDeal(product);
    setPose(reaction.pose);
    setLine(reaction.line);
    setBump((value) => value + 1);
  }, []);

  // Bergiliran, supaya kalimat yang sama tidak muncul dua kali berturut-turut.
  const next = useCallback((key: string, list: Reaction[]) => {
    const index = cursor.current[key] ?? Math.floor(Math.random() * list.length);
    cursor.current[key] = (index + 1) % list.length;
    return list[index];
  }, []);

  useEffect(() => {
    react(greeting());
    try {
      setRefused(Number(localStorage.getItem("bagas-tolak") ?? 0) || 0);
      if (localStorage.getItem("bagas-suara") === "mati") {
        setSound(false);
        setSoundEnabled(false);
      }
    } catch {}
    // Audio baru boleh menyala setelah klik atau sentuhan pertama.
    window.addEventListener("pointerdown", unlockSound);
    window.addEventListener("keydown", unlockSound);
    return () => {
      window.removeEventListener("pointerdown", unlockSound);
      window.removeEventListener("keydown", unlockSound);
    };
  }, [react]);

  const toggleSound = () => {
    const value = !sound;
    setSound(value);
    setSoundEnabled(value);
    try {
      localStorage.setItem("bagas-suara", value ? "nyala" : "mati");
    } catch {}
    if (value) {
      unlockSound();
      playSound("pop");
    }
  };

  const onPick = useCallback(
    (id: PropId) => {
      unlockSound();
      playSound(id);
      const reaction = next(id, REACTIONS[id]);
      // Barang di scene 3D bukan tombol HTML, jadi dilacak manual.
      track("prop_click", { item: id, pose: reaction.pose, line_text: reaction.line });
      react(reaction, products.find((product) => product.prop === id) ?? null);
    },
    [next, react, products],
  );

  const onSakti = () => {
    unlockSound();
    playSound("sakti");
    react(next("sakti", KALIMAT_SAKTI));
    setRefused((value) => {
      const total = value + 1;
      try {
        localStorage.setItem("bagas-tolak", String(total));
      } catch {}
      return total;
    });
  };

  // Ganti mood berkeliling semua pose; pose yang sedang tampil dilewati.
  const nextMood = POSE_IDS[mood] === pose ? POSE_IDS[(mood + 1) % POSE_IDS.length] : POSE_IDS[mood];
  const onMood = () => {
    unlockSound();
    playSound("pop");
    react({ pose: nextMood, line: POSE_LINES[nextMood] });
    setMood((POSE_IDS.indexOf(nextMood) + 1) % POSE_IDS.length);
  };

  return (
    <section className="stage">
      <header className="top" data-track-area="header">
        <div className="brand">
          <span className="badge" aria-hidden="true">
            AI
          </span>
          <h1>Budak Kantor AI</h1>
        </div>
        <div className="squares">
          <button
            type="button"
            className="square"
            onClick={toggleSound}
            aria-pressed={sound}
            aria-label={sound ? "Suara nyala" : "Suara mati"}
            title={sound ? "Matikan suara" : "Nyalakan suara"}
            data-track="toggle_suara"
            data-track-value={sound ? "mati" : "nyala"}
          >
            <SoundIcon on={sound} />
          </button>
          <div className="squares only-wide">
            <SocialLinks />
          </div>
        </div>
      </header>

      <div className="room">
        <Scene pose={pose} bump={bump} onPick={onPick} />
        {line && (
          <div className="bubble" key={bump} aria-live="polite">
            <span aria-hidden="true">{typed}</span>
            <span className="sr-only">{line}</span>
          </div>
        )}
      </div>

      <div className="desk" data-track-area="meja">
        <div className="actions">
          <button type="button" className="btn red" onClick={onSakti} data-track="kalimat_sakti">
            Minta kalimat sakti
          </button>
          <button type="button" className="btn" onClick={onMood} data-track="mood" data-track-value={nextMood}>
            Ganti mood
          </button>
        </div>
        {/* Tempat ini selalu setinggi kartu produk supaya halaman tidak melompat saat kartunya muncul. */}
        <div className="desk-slot" data-track-area="balon">
          {deal ? (
            <>
              <a
                className="deal"
                href={deal.url}
                target="_blank"
                rel="sponsored noreferrer"
                data-track="afiliasi_balon"
                data-track-value={deal.prop}
              >
                <Thumb product={deal} />
                <span>
                  <b>{deal.name}</b>
                  {deal.price}
                </span>
                <span aria-hidden="true">→</span>
              </a>
              {dealCount > 1 && (
                <Link className="deal-more" href={`/barang/${deal.prop}`} data-track="lihat_barang_lain" data-track-value={deal.prop}>
                  Lihat {dealCount - 1} pilihan lainnya
                </Link>
              )}
            </>
          ) : (
            <>
              <p>
                Kerjaan ditolak dengan sopan: <b>{refused}</b>
              </p>
              <p className="hint">Klik Bagas, jam dinding, atau barang di mejanya.</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
