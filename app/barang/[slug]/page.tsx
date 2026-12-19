import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PropArt from "../../../components/PropArt";
import { Footer, PageTop } from "../../../components/SiteParts";
import Thumb from "../../../components/Thumb";
import { loadProducts } from "../../../lib/affiliate-sheet";
import { loadTemplates } from "../../../lib/template-sheet";
import { lowestPrice } from "../../../lib/templates";
import { PROP_IDS, PROP_PAGES, groupByProp, isPropId } from "../../../lib/shop";

// Sama seperti halaman utama: baca ulang Google Sheet paling lambat tiap 5 menit.
export const revalidate = 300;

export const generateStaticParams = () => PROP_IDS.map((slug) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isPropId(slug)) return {};
  const { label, intro } = PROP_PAGES[slug];
  return { title: `${label} pilihan Bagas — Budak Kantor AI`, description: intro };
}

export default async function BarangPage({ params }: Props) {
  const { slug } = await params;
  if (!isPropId(slug)) notFound();

  const [products, templates] = await Promise.all([loadProducts(), loadTemplates()]);
  const groups = groupByProp(products);
  const items = groups.get(slug) ?? [];
  const { label, intro } = PROP_PAGES[slug];
  const from = lowestPrice(templates);
  // Barang yang sedang dibuka selalu jadi tab pertama supaya terlihat di HP.
  const tabs = [slug, ...PROP_IDS.filter((id) => id !== slug)].filter((id) => groups.has(id));

  return (
    <main className="page dark">
      <PageTop />
      <section className="wrap page-head">
        <div>
          <p className="tag red">Rekomendasi</p>
          <h1>{label}</h1>
          <p className="lead">{intro}</p>
        </div>
        <PropArt id={slug} />
      </section>

      {tabs.length > 1 && (
        <nav className="wrap tabs" aria-label="Barang lain" data-track-area="halaman_barang">
          {tabs.map((id) => (
            <Link
              key={id}
              href={`/barang/${id}`}
              className="chip"
              aria-current={id === slug ? "page" : undefined}
              data-track="tab_barang"
              data-track-value={id}
            >
              {PROP_PAGES[id].label}
            </Link>
          ))}
        </nav>
      )}

      <section className="band shelf-wall" data-track-area="halaman_barang">
        <div className="wrap">
          {items.length > 0 ? (
            <ul className="goods">
              {items.map((product, index) => (
                <li key={`${product.url}-${index}`}>
                  {index === 0 && <span className="pick">Pilihan Bagas</span>}
                  <Thumb product={product} size="card" />
                  <div className="goods-info">
                    <b>{product.name}</b>
                    {product.note && <p>{product.note}</p>}
                    {product.price && <span className="price">{product.price}</span>}
                    <a
                      className="btn red"
                      href={product.url}
                      target="_blank"
                      rel="sponsored noreferrer"
                      aria-label={`Lihat barang: ${product.name}`}
                      data-track="afiliasi_halaman"
                      data-track-value={`${slug}:${index + 1}`}
                    >
                      Lihat barang
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty">Belum ada barang di sini. Bagas masih survei harga.</p>
          )}
          {templates.length > 0 && (
            <Link className="banner" href="/template" data-track="banner_template" data-track-value={slug}>
              <b>Barangnya udah ada. Cutinya udah dicatat?</b>
              Lihat Template Bagas{from && `, mulai ${from}`}.
            </Link>
          )}
        </div>
      </section>

      <Footer>
        Gue nggak digaji buat promosi. Tapi kalau lo beli lewat link di sini, gue dapat komisi kecil. Harga bisa berubah, cek
        di toko.
      </Footer>
    </main>
  );
}
