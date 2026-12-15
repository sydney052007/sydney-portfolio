"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import PaintingPanel from "@/components/PaintingPanel";
import MusicPanel from "@/components/MusicPanel";
import TextilePanel from "@/components/TextilePanel";
import BakingPanel from "@/components/BakingPanel";

const categories = [
  { id: "painting", label: { zh: "繪畫", en: "Painting" } },
  { id: "music", label: { zh: "音樂", en: "Music" } },
  { id: "textile", label: { zh: "織品手作", en: "Textiles" } },
  { id: "baking", label: { zh: "烘焙", en: "Baking" } },
] as const;

type CategoryId = (typeof categories)[number]["id"];

export default function InterestsExplorer() {
  const { t } = useLang();
  const [active, setActive] = useState<CategoryId>("painting");

  return (
    <div className="mt-10">
      <div className="grid grid-cols-2 gap-x-8 gap-y-4 md:grid-cols-4">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setActive(category.id)}
            aria-pressed={active === category.id}
            className={`border-t pt-3 text-left font-serif text-lg font-semibold transition-colors ${
              active === category.id
                ? "border-accent text-accent"
                : "border-border text-foreground hover:text-accent"
            }`}
          >
            {t(category.label)}
          </button>
        ))}
      </div>

      <div key={active} className="page-fade-in mt-8">
        {active === "painting" && <PaintingPanel />}
        {active === "music" && <MusicPanel />}
        {active === "textile" && <TextilePanel />}
        {active === "baking" && <BakingPanel />}
      </div>
    </div>
  );
}
