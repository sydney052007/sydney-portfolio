import type { Metadata } from "next";
import { T } from "@/lib/i18n";
import InterestsExplorer from "@/components/InterestsExplorer";

export const metadata: Metadata = {
  title: "Interests 興趣 — 陳詠歆 / Sydney Chen",
};

export default function InterestsPage() {
  return (
    <section className="py-20">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
        Off Duty
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">
        <T v={{ zh: "興趣", en: "Interests" }} />
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        <T
          v={{
            zh: "這裡是我生活中的另一面，有許多我創作的痕跡。",
            en: "The other side of my life, and the things I make along the way.",
          }}
        />
      </p>

      <InterestsExplorer />
    </section>
  );
}
