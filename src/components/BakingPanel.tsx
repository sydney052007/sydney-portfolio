"use client";

import { useState } from "react";
import Image from "next/image";
import { T, useLang } from "@/lib/i18n";
import { recipes } from "@/data/recipes";

export default function BakingPanel() {
  const { t } = useLang();
  const [selected, setSelected] = useState(recipes[0]?.image ?? null);
  const active = recipes.find((recipe) => recipe.image === selected);

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {recipes.map((recipe) => (
          <button
            key={recipe.image}
            type="button"
            onClick={() => setSelected(recipe.image)}
            aria-pressed={selected === recipe.image}
            className={`overflow-hidden rounded-xl border text-left transition-colors ${
              selected === recipe.image
                ? "border-accent"
                : "border-border hover:border-accent/40"
            }`}
          >
            <div className="relative aspect-square w-full overflow-hidden bg-foreground/5">
              <Image
                src={recipe.image}
                alt={t(recipe.name)}
                fill
                sizes="(min-width: 768px) 18vw, 33vw"
                className="object-cover"
              />
            </div>
            <p className="p-2 text-xs font-medium leading-snug text-foreground">
              {t(recipe.name)}
            </p>
          </button>
        ))}
      </div>

      {active && (
        <div
          key={active.image}
          className="page-fade-in mt-10 border-l-2 border-accent/40 pl-6"
        >
          <h3 className="font-serif text-2xl font-semibold leading-snug">
            <T v={active.name} />
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-foreground/85">
            <T v={active.description} />
          </p>
          <p className="mt-4 text-xs text-muted"><T v={active.meta} /></p>
        </div>
      )}
    </div>
  );
}
