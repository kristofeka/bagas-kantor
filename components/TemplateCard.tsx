import type { Template } from "../lib/templates";

const Buy = ({ template, track }: { template: Template; track: string }) => (
  <a className="btn buy" href={template.url} target="_blank" rel="noreferrer" data-track={track} data-track-value={template.id}>
    Beli di Lynk
  </a>
);

const Price = ({ template }: { template: Template }) =>
  template.price ? (
    <p className="tpl-price">
      <b>{template.price}</b>
      {template.oldPrice && (
        <s>
          <span className="sr-only">Harga sebelumnya </span>
          {template.oldPrice}
        </s>
      )}
    </p>
  ) : null;

// Kartu lengkap. Yang utama lebih lebar dan tombolnya lebih menonjol.
export default function TemplateCard({ template, main = false, track }: { template: Template; main?: boolean; track: string }) {
  return (
    <article className={main ? "tpl main" : "tpl"}>
      {template.image && (
        <div className="sheet">
          <div className="sheet-cols" aria-hidden="true">
            {"ABCDE".split("").map((letter) => (
              <span key={letter}>{letter}</span>
            ))}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={template.image} alt={`Contoh isi ${template.name}`} loading="lazy" />
        </div>
      )}
      <div className="tpl-body">
        <div className="tpl-info">
          <h3>{template.name}</h3>
          {template.features.length > 0 && (
            <ul>
              {template.features.map(({ title, text }) => (
                <li key={title}>
                  <svg viewBox="0 0 22 22" aria-hidden="true">
                    <rect x="1" y="1" width="20" height="20" rx="4" />
                    <path d="M6 11.5l3.5 3.5L16 7.5" />
                  </svg>
                  <span>
                    <b>{title}</b>
                    {text && `, ${text}`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="tpl-buy">
          <Price template={template} />
          <Buy template={template} track={track} />
          {template.note && <p className="tpl-note">{template.note}</p>}
        </div>
      </div>
    </article>
  );
}

// Baris ringkas untuk beranda saat templatenya sudah tiga atau lebih.
export const TemplateRow = ({ template }: { template: Template }) => (
  <a className="tpl-row" href={template.url} target="_blank" rel="noreferrer" data-track="lynk_beranda" data-track-value={template.id}>
    {template.image ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={template.image} alt="" loading="lazy" />
    ) : (
      <span className="tpl-blank" />
    )}
    <span>
      <b>{template.name}</b>
      {template.price}
    </span>
    <span aria-hidden="true">→</span>
  </a>
);
