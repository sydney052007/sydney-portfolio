import type { Metadata } from "next";
import { experiences } from "@/data/experiences";
import { T } from "@/lib/i18n";
import ExperienceItem from "@/components/ExperienceItem";

export const metadata: Metadata = {
  title: "Experience 更多經歷 — 陳詠歆 / Sydney Chen",
};

export default function ExperiencesPage() {
  return (
    <section className="py-20">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
        Experience
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">
        <T v={{ zh: "更多經歷", en: "More Experience" }} />
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        <T
          v={{
            zh: "四段自主學習與跨領域經歷，橫跨空間科技、生態設計與生成藝術，與作品集裡的專案性質不同。",
            en: "Four self-directed, interdisciplinary projects across spatial technology, ecological design and generative art.",
          }}
        />
      </p>

      <div className="relative mt-16">
        <div className="absolute bottom-0 left-4 top-0 w-px bg-accent/25 md:left-1/2 md:-translate-x-1/2" />
        <div className="space-y-14">
          {experiences.map((item, index) => (
            <ExperienceItem
              key={index}
              item={item}
              index={index}
              align={index % 2 === 0 ? "left" : "right"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
