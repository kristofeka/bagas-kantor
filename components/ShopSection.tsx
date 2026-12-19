import Link from "next/link";
import { PROP_IDS, PROP_PAGES, groupByProp, type Product } from "../lib/shop";
import Thumb from "./Thumb";

// Rak barang di beranda: satu petak per barang, menuju /barang/[slug].
export default function ShopSection({ products }: { products: Product[] }) {
  const groups = groupByProp(products);
  if (groups.size === 0) return null;
  return (
    <section id="barang" className="band dark" data-track-area="barang_bagas">
      <div className="wrap">
        <p className="tag red">Rekomendasi</p>
        <h2>Barang Bagas</h2>
        <p className="lead soft">
          Gue nggak digaji buat promosi. Tapi kalau lo beli lewat link di sini, gue dapat komisi kecil.
        </p>
        <ul className="shelf">
          {PROP_IDS.filter((id) => groups.has(id)).map((id) => {
            const items = groups.get(id)!;
            return (
              <li key={id}>
                <Link href={`/barang/${id}`} data-track="buka_halaman_barang" data-track-value={id}>
                  <span className="shelf-item">
                    <Thumb product={items[0]} size="card" />
                  </span>
                  <span className="shelf-label">
                    <b>{PROP_PAGES[id].label}</b>
                    {items.length} pilihan
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
