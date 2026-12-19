import Link from "next/link";
import { SocialLinks } from "./Icons";

// Kepala halaman untuk /barang/[slug] dan /template.
export const PageTop = () => (
  <header className="page-top" data-track-area="header">
    <Link href="/" className="back" data-track="balik_ke_meja">
      ← Meja Bagas
    </Link>
    <span className="badge" aria-hidden="true">
      AI
    </span>
  </header>
);

export const Footer = ({ children }: { children: React.ReactNode }) => (
  <footer className="footer" data-track-area="footer">
    <div className="wrap">
      <p>{children}</p>
      <div className="squares">
        <SocialLinks />
      </div>
    </div>
  </footer>
);
