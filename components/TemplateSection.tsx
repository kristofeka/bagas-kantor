import Link from "next/link";
import type { Template } from "../lib/templates";
import TemplateCard, { TemplateRow } from "./TemplateCard";

// Beranda: satu template utama (baris teratas di sheet), lalu paling banyak tiga lainnya.
const MAX_ROWS = 3;

export default function TemplateSection({ templates }: { templates: Template[] }) {
  const [first, ...rest] = templates;
  if (!first) return null;
  return (
    <section id="template" className="band green" data-track-area="template_bagas">
      <div className="wrap">
        <p className="tag yellow">Buatan sendiri</p>
        <h2>Template Bagas</h2>
        <p className="lead">Kerjaan boleh berantakan. Catatannya jangan.</p>
        <div className="tpl-layout">
          <TemplateCard template={first} main track="lynk_beranda" />
          {rest.length === 1 && <TemplateCard template={rest[0]} track="lynk_beranda" />}
          {rest.length > 1 && (
            <div className="tpl-rows">
              {rest.slice(0, MAX_ROWS).map((template) => (
                <TemplateRow key={template.url} template={template} />
              ))}
              <Link className="btn yellow" href="/template" data-track="lihat_semua_template">
                Lihat semua template
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
