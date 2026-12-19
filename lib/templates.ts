// Template spreadsheet milik sendiri yang dijual di Lynk. Diatur di Google Sheet (lihat docs/template.md).
// File ini hanya berisi tipe dan fungsi kecil; aman dipakai di browser.

export type Template = {
  id: string;
  name: string;
  // Isi template: judul singkat dan penjelasannya.
  features: { title: string; text: string }[];
  note: string;
  price: string;
  oldPrice: string;
  url: string;
  image: string;
  category: string;
};

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Harga terendah untuk teks "mulai Rp…". Harga berupa teks bebas dilewati.
export const lowestPrice = (templates: Template[]) => {
  const prices = templates.flatMap(({ price }) => (/^Rp[\d.]+$/.test(price) ? [price] : []));
  const value = (price: string) => Number(price.replace(/\D/g, ""));
  return prices.sort((a, b) => value(a) - value(b))[0];
};
