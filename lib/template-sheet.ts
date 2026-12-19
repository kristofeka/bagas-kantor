import { SHEET_REFRESH_SECONDS, YES, formatPrice, isLink, parseCsv, toCsvUrl } from "./affiliate-sheet";
import { slugify, type Template } from "./templates";

// Membaca daftar template dari tab "template-lynk". Hanya dipanggil di server.
// Panduan: docs/template.md

// Nomor (gid) tab "template-lynk" di spreadsheet yang sama dengan produk afiliasi.
const TEMPLATE_GID = "20270101";

// Bawaan: spreadsheet dari AFFILIATE_SHEET_URL, tab TEMPLATE_GID. Bisa diganti lewat TEMPLATE_SHEET_URL.
const templateCsvUrl = () => {
  const own = process.env.TEMPLATE_SHEET_URL;
  if (own) return toCsvUrl(own);
  const id = process.env.AFFILIATE_SHEET_URL?.match(/\/spreadsheets\/d\/(?!e\/)([a-zA-Z0-9-_]+)/)?.[1];
  return id ? `https://docs.google.com/spreadsheets/d/${id}/export?format=csv&gid=${TEMPLATE_GID}` : null;
};

// Gambar boleh alamat http(s) atau file di folder public, mis. /template/planner-karier.webp.
const isImage = (value: string) => /^\/(?!\/)/.test(value) || isLink(value);

export const parseTemplates = (csv: string): Template[] => {
  const [header = [], ...rows] = parseCsv(csv);
  const names = header.map((cell) => cell.trim().toLowerCase());
  const templates: Template[] = [];
  rows.forEach((row, index) => {
    const at = (name: string) => (row[names.indexOf(name)] ?? "").trim();
    if (!YES.has(at("aktif").toLowerCase())) return;
    const problem = !at("nama")
      ? "kolom nama kosong"
      : !isLink(at("link"))
        ? "kolom link kosong atau bukan alamat http(s)"
        : at("gambar") && !isImage(at("gambar"))
          ? "kolom gambar bukan alamat http(s) atau file /template/…"
          : null;
    if (problem) {
      console.warn(`[template] Baris ${index + 2} dilewati: ${problem}`);
      return;
    }
    templates.push({
      id: slugify(at("nama")),
      name: at("nama"),
      // Satu baris di dalam sel = satu poin, ditulis "Judul: penjelasan".
      features: at("isi")
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const cut = line.indexOf(":");
          return cut < 0
            ? { title: line, text: "" }
            : { title: line.slice(0, cut).trim(), text: line.slice(cut + 1).trim() };
        }),
      note: at("catatan"),
      price: formatPrice(at("harga")),
      oldPrice: formatPrice(at("harga_coret")),
      url: at("link"),
      image: at("gambar"),
      category: at("kategori"),
    });
  });
  return templates;
};

// Bila tab belum ada atau gagal dibaca, hasilnya kosong dan bagian template otomatis tersembunyi.
export const loadTemplates = async (): Promise<Template[]> => {
  const url = templateCsvUrl();
  if (!url) return [];
  try {
    const response = await fetch(url, { next: { revalidate: SHEET_REFRESH_SECONDS } });
    const type = response.headers.get("content-type") ?? "";
    if (!response.ok || type.includes("text/html")) {
      console.warn(`[template] Tab template-lynk tidak bisa dibaca (status ${response.status}).`);
      return [];
    }
    return parseTemplates(await response.text());
  } catch (error) {
    console.warn("[template] Gagal membaca sheet:", error);
    return [];
  }
};
