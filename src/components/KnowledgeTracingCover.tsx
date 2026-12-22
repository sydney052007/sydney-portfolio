"use client";

import { T } from "@/lib/i18n";

// Feature-ladder thumbnail for the Knowledge Tracing card, drawn in HTML so it
// fits any frame shape without cropping. Sizes use container units of the frame.
// Tall frames (14rem and up: tablet and desktop) stack the three levels top to bottom
// with subtitles and AUC lines. Short frames (phones) lay them out left to right and
// keep only the level names and the two gains.
// Class names are written out in full (no string building), so Tailwind can find them.
// Numbers: 5-fold CV ROC-AUC (results/05_report_tables/a_main_A.csv, b_paired_A.csv).

const levels = [
  { id: "R0", sub: { zh: "對錯歷史", en: "Answer history" }, auc: "AUC 0.67", strong: false },
  { id: "R0d", sub: { zh: "＋題目難度、上一題", en: "+ difficulty, last answer" }, auc: "AUC 0.75", strong: false },
  { id: "R1", sub: { zh: "＋行為特徵", en: "+ behavior" }, auc: "AUC 0.75–0.76", strong: true },
];

const gains = [
  { from: "+0.077", to: "–0.078", tone: "text-accent", note: { zh: "主要增益", en: "main gain" } },
  { from: "+0.005", to: "–0.010", tone: "text-[#8a4a18]", note: { zh: "行為特徵", en: "behavior" } },
];

function Level({ l }: { l: (typeof levels)[number] }) {
  return (
    <div
      className={`shrink-0 rounded-[2cqmin] border-[0.5cqmin] border-accent px-[2.4cqw] py-[1.6cqh] text-center leading-tight [@container(min-height:14rem)]:w-[64cqw] [@container(min-height:14rem)]:px-[3cqmin] [@container(min-height:14rem)]:py-[1.6cqmin] ${
        l.strong ? "bg-accent text-background" : "bg-accent-soft text-foreground"
      }`}
    >
      <p className="font-serif text-[6.4cqw] font-bold [@container(min-height:14rem)]:inline [@container(min-height:14rem)]:text-[6cqmin]">{l.id}</p>
      <p
        className={`hidden whitespace-nowrap text-[3.6cqmin] [@container(min-height:14rem)]:block ${
          l.strong ? "text-accent-soft" : "text-accent"
        }`}
      >
        <T v={l.sub} />
        <span className="tabular-nums opacity-80"> · {l.auc}</span>
      </p>
    </div>
  );
}

function Gain({ g }: { g: (typeof gains)[number] }) {
  return (
    <div
      className={`flex min-w-0 flex-1 flex-col items-center justify-center text-center font-bold leading-tight tabular-nums ${g.tone} [@container(min-height:14rem)]:flex-none [@container(min-height:14rem)]:flex-row [@container(min-height:14rem)]:gap-[2cqmin]`}
    >
      <span aria-hidden="true" className="text-[5.4cqw] leading-none [@container(min-height:14rem)]:hidden">→</span>
      <span aria-hidden="true" className="hidden text-[5cqmin] leading-none [@container(min-height:14rem)]:inline">↓</span>
      <p className="text-[4.2cqw] [@container(min-height:14rem)]:text-[4.6cqmin]">
        <span className="inline-block whitespace-nowrap">{g.from}</span>
        <span className="inline-block whitespace-nowrap">{g.to}</span>
      </p>
      <p className="hidden whitespace-nowrap text-[3.4cqmin] font-normal [@container(min-height:14rem)]:block">
        <T v={g.note} />
      </p>
    </div>
  );
}

export default function KnowledgeTracingCover() {
  return (
    <div className="absolute inset-0 bg-background [container-type:size] [&_p]:text-center!">
      <div className="flex h-full flex-col items-center justify-center gap-[2.4cqmin] px-[4cqw] py-[4cqh]">
        <p className="hidden text-[3.4cqmin] text-muted [@container(min-height:14rem)]:block">
          <T v={{ zh: "交叉驗證 ROC-AUC（5-fold）", en: "Cross-validation ROC-AUC (5-fold)" }} />
        </p>
        <div className="flex w-full items-center justify-center gap-[1.4cqw] [@container(min-height:14rem)]:flex-col [@container(min-height:14rem)]:gap-[1.6cqmin]">
          <Level l={levels[0]} />
          <Gain g={gains[0]} />
          <Level l={levels[1]} />
          <Gain g={gains[1]} />
          <Level l={levels[2]} />
        </div>
      </div>
    </div>
  );
}
