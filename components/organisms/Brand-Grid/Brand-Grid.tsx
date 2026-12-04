"use client";

import { useState } from "react";
import ToggleGroup from "@/components/molecules/Toggle-Group/Toggle-Group";
import type { Brand } from "@/lib/content/home";
import "./brand-grid.scss";

type Sort = "category" | "a-to-z";

const sortOptions = [
  { value: "category", label: "By category" },
  { value: "a-to-z", label: "A to Z" },
];

// "Worked with" brands, shown as text. Sorts by category (rows) or A to Z (one grid).
export default function BrandGrid({ brands }: { brands: Brand[] }) {
  const [sort, setSort] = useState<Sort>("category");
  const categories = [...new Set(brands.map((brand) => brand.category))];
  const alphabetical = [...brands].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className={`jstn-brand-grid jstn-brand-grid--${sort === "category" ? "by-category" : "a-to-z"}`}>
      <div className="jstn-brand-grid__head">
        <p className="jstn-brand-grid__count">Worked with · {brands.length} brands</p>
        <ToggleGroup label="Sort brands" options={sortOptions} value={sort} onChange={(value) => setSort(value as Sort)} />
      </div>

      {sort === "category" ? (
        <dl className="jstn-brand-grid__rows">
          {categories.map((category) => (
            <div key={category} className="jstn-brand-grid__row">
              <dt className="jstn-brand-grid__category">{category}</dt>
              {brands
                .filter((brand) => brand.category === category)
                .map((brand) => (
                  <dd key={brand.name} className="jstn-brand-grid__tile">
                    {brand.name}
                  </dd>
                ))}
            </div>
          ))}
        </dl>
      ) : (
        <ul className="jstn-brand-grid__list">
          {alphabetical.map((brand) => (
            <li key={brand.name} className="jstn-brand-grid__tile">
              {brand.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
