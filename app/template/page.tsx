import type { Metadata } from "next";
import { Footer, PageTop } from "../../components/SiteParts";
import TemplateGrid from "../../components/TemplateGrid";
import { loadTemplates } from "../../lib/template-sheet";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Template Bagas — Budak Kantor AI",
  description: "Template Google Sheets siap pakai buat budak kantor. Kerjaan boleh berantakan. Catatannya jangan.",
};

export default async function TemplatePage() {
  const templates = await loadTemplates();
  return (
    <main className="page green">
      <PageTop />
      <section className="wrap page-body" data-track-area="halaman_template">
        <p className="tag yellow">Buatan sendiri</p>
        <h1>Template Bagas</h1>
        <p className="lead">Kerjaan boleh berantakan. Catatannya jangan.</p>
        {templates.length > 0 ? (
          <TemplateGrid templates={templates} />
        ) : (
          <p className="empty">Templatenya lagi dirapikan. Coba mampir lagi sebentar.</p>
        )}
      </section>
      <Footer>Bagas itu karakter fiktif buatan AI. Harga bisa berubah, cek lagi di Lynk sebelum beli.</Footer>
    </main>
  );
}
