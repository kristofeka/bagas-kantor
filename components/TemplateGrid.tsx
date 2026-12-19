"use client";

import { useState } from "react";
import type { Template } from "../lib/templates";
import TemplateCard from "./TemplateCard";

// Tab kategori baru berguna kalau templatenya sudah banyak.
const MIN_FOR_TABS = 5;
const ALL = "Semua";

export default function TemplateGrid({ templates }: { templates: Template[] }) {
  const [active, setActive] = useState(ALL);
  const categories = [...new Set(templates.map(({ category }) => category).filter(Boolean))];
  const tabs = templates.length >= MIN_FOR_TABS && categories.length > 1;
  const shown = tabs && active !== ALL ? templates.filter(({ category }) => category === active) : templates;
  return (
    <>
      {tabs && (
        <div className="tabs" role="group" aria-label="Kategori template">
          {[ALL, ...categories].map((category) => (
            <button
              key={category}
              type="button"
              className="chip"
              aria-pressed={category === active}
              data-track="kategori_template"
              data-track-value={category}
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}
      <div className="tpl-grid">
        {shown.map((template) => (
          <TemplateCard key={template.url} template={template} track="lynk_halaman" />
        ))}
      </div>
    </>
  );
}
