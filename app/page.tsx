import Experience from "../components/Experience";
import ShopSection from "../components/ShopSection";
import { Footer } from "../components/SiteParts";
import TemplateSection from "../components/TemplateSection";
import { loadProducts } from "../lib/affiliate-sheet";
import { loadTemplates } from "../lib/template-sheet";

// Halaman dibuat ulang paling lambat tiap 5 menit supaya perubahan di Google Sheet ikut tampil.
export const revalidate = 300;

export default async function Page() {
  const [products, templates] = await Promise.all([loadProducts(), loadTemplates()]);
  return (
    <main>
      <Experience products={products} />
      <nav className="jump" aria-label="Pilih bagian" data-track-area="pilih_bagian">
        {templates.length > 0 && (
          <a className="green" href="#template" data-track="buka_template_bagas">
            <b>Template Bagas</b>
            Spreadsheet siap pakai
          </a>
        )}
        {products.length > 0 && (
          <a className="red" href="#barang" data-track="buka_barang_bagas">
            <b>Barang Bagas</b>
            Buat meja dan kerja lo
          </a>
        )}
      </nav>
      <TemplateSection templates={templates} />
      <ShopSection products={products} />
      <Footer>Bagas itu karakter fiktif buatan AI. Harga bisa berubah, cek lagi sebelum beli.</Footer>
    </main>
  );
}
