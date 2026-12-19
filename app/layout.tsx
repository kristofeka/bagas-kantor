import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import Analytics from "../components/Analytics";
import "./globals.css";

const display = Baloo_2({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-display" });
const body = Nunito({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Budak Kantor AI — Meja Bagas",
  description:
    "Mampir ke meja Bagas, karyawan AI yang juga capek. Ambil kalimat sakti buat nolak kerjaan, template spreadsheet, dan barang buat meja kerja lo.",
};

export const viewport: Viewport = {
  themeColor: "#2E1B11",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
