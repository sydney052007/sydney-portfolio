import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/lib/i18n";
import { Block, Points, Roles } from "@/components/CaseParts";
import * as c from "@/data/knowledgeTracingCase";

export const metadata: Metadata = {
  title: "Knowledge Tracing 知識追蹤 — 陳詠歆 / Sydney Chen",
};

const link = "font-medium text-accent underline underline-offset-4 hover:text-accent-strong";
const modelColor: Record<string, string> = { LR: "#2e6a9e", RF: "#b8692a" };

function ResultTable({ rows, caption }: { rows: c.Row[]; caption: { zh: string; en: string } }) {
  return (
    <table className="mt-8 w-full text-sm">
      <caption className="mb-3 text-left text-sm text-muted">
        <T v={caption} />
      </caption>
      <thead>
        <tr className="text-left text-muted">
          <th scope="col" className="py-2 pr-3 font-normal">
            <T v={{ zh: "特徵", en: "Features" }} />
          </th>
          <th scope="col" className="py-2 pr-3 font-normal">LR</th>
          <th scope="col" className="py-2 font-normal">RF</th>
        </tr>
      </thead>
      <tbody className="tabular-nums">
        {rows.map((row, i) => (
          <tr key={i} className={`border-t border-dashed border-border align-top ${row.strong ? "font-semibold" : ""}`}>
            <th scope="row" className="whitespace-nowrap py-3 pr-3 text-left font-semibold">
              <T v={row.label} />
            </th>
            {[row.lr, row.rf].map((value, j) => {
              // Let an interval or SD drop to its own line on narrow screens, never mid-value.
              const cut = value.search(/ [±[]/);
              return (
                <td key={j} className="py-3 pr-3">
                  <span className="whitespace-nowrap">{cut < 0 ? value : value.slice(0, cut)}</span>{" "}
                  {cut >= 0 && <span className="inline-block sm:whitespace-nowrap">{value.slice(cut + 1)}</span>}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function GainChart() {
  const max = 0.08;
  return (
    <figure className="mt-8">
      <figcaption className="text-sm text-muted">
        <T v={{ zh: "交叉驗證的 ROC-AUC 增益（5 個 fold 的平均）", en: "ROC-AUC gain in cross-validation (mean of five folds)" }} />
      </figcaption>
      <div className="mt-4 space-y-5">
        {c.cvGains.map((group) => (
          <div key={group.step} className="grid items-center gap-x-3 gap-y-2 sm:grid-cols-[5.5rem_1fr]">
            <span className="whitespace-nowrap text-sm font-semibold">{group.step}</span>
            <div className="space-y-1.5 border-l border-foreground/40">
              {group.values.map((v) => (
                <div key={v.model} className="flex items-center gap-2 pr-28 text-sm tabular-nums">
                  <span
                    className="h-4 shrink-0 rounded-r"
                    style={{ width: `${(v.delta / max) * 100}%`, background: modelColor[v.model] }}
                  />
                  <span className="whitespace-nowrap">
                    {v.model} +{v.delta.toFixed(4)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}

function IntervalChart() {
  const min = -0.004;
  const max = 0.012;
  const x = (v: number) => `${((v - min) / (max - min)) * 100}%`;
  return (
    <figure className="mt-8">
      <figcaption className="text-sm text-muted">
        <T v={{ zh: "測試集的 R1 − R0d 與 95% 區間（虛線為 0，代表沒有差異）", en: "R1 − R0d on the test set with 95% intervals (dashed line: 0, no difference)" }} />
      </figcaption>
      <div className="mt-4 grid grid-cols-[2rem_1fr] gap-x-3 text-sm tabular-nums">
        {c.testIntervals.map((r) => (
          <div key={r.model} className="contents">
            <span className="flex h-14 items-center font-semibold">{r.model}</span>
            <div className="relative h-14">
              <span className="absolute inset-y-0 border-l border-dashed border-foreground/60" style={{ left: x(0) }} />
              <span
                className="absolute top-1/2 h-0.5 -translate-y-1/2"
                style={{ left: x(r.low), width: `${((r.high - r.low) / (max - min)) * 100}%`, background: modelColor[r.model] }}
              />
              <span
                className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ left: x(r.delta), background: modelColor[r.model] }}
              />
              <span className="absolute top-0 -translate-x-1/2 text-xs" style={{ left: x(r.delta) }}>
                +{r.delta.toFixed(4)}
              </span>
            </div>
          </div>
        ))}
        <span />
        <div className="relative h-6 border-t border-border text-xs text-muted">
          {[0, 0.005, 0.01].map((v) => (
            <span key={v} className="absolute top-1 -translate-x-1/2" style={{ left: x(v) }}>
              {v === 0 ? "0" : `+${v.toFixed(3)}`}
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}

export default function KnowledgeTracingPage() {
  return (
    <article className="py-20">
      <Link href="/projects" className={`text-sm ${link}`}>
        <span aria-hidden="true">← </span>
        <T v={{ zh: "返回作品集", en: "Back to projects" }} />
      </Link>
      <p className="mt-8 text-xs font-medium uppercase tracking-[0.2em] text-accent">Case Study</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
        <T v={c.title} />
      </h1>
      <p className="mt-5 text-base leading-relaxed text-foreground/85">
        <T v={c.summary} />
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {c.tech.map((item) => (
          <span key={item} className="rounded-full bg-foreground/5 px-2.5 py-1 text-xs text-foreground/70">
            {item}
          </span>
        ))}
      </div>
      <a href={c.repoUrl} target="_blank" rel="noreferrer" className={`mt-5 inline-block text-sm ${link}`}>
        GitHub
      </a>

      <Block title={{ zh: "目的", en: "Purpose" }}>
        <Points items={c.purpose} />
      </Block>

      <Block title={{ zh: "資料", en: "Data" }}>
        <dl className="mt-5 text-base leading-relaxed">
          {c.dataRows.map((row, i) => (
            <div key={i} className="border-t border-dashed border-border py-3 sm:grid sm:grid-cols-[12rem_1fr] sm:gap-4">
              <dt className="text-muted"><T v={row.label} /></dt>
              <dd className="text-foreground/85"><T v={row.value} /></dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block title={{ zh: "方法", en: "Method" }}>
        <dl className="mt-5 text-base leading-relaxed">
          {c.levels.map((level) => (
            <div key={level.id} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-dashed border-border py-3">
              <dt className="font-serif font-semibold text-accent">{level.id}</dt>
              <dd className="text-foreground/85"><T v={level.adds} /></dd>
            </div>
          ))}
        </dl>
        <Points items={c.method} />
      </Block>

      <Block title={{ zh: "設計理由", en: "Design Rationale" }}>
        <Points items={c.rationale} />
      </Block>

      <Block title={{ zh: "交叉驗證結果", en: "Cross-Validation Results" }}>
        <GainChart />
        <ResultTable
          rows={c.cvRows}
          caption={{ zh: "ROC-AUC，5 個 fold 的平均 ± 標準差", en: "ROC-AUC, mean ± SD over five folds" }}
        />
        <div className="mt-8"><Points items={c.cvPoints} /></div>
      </Block>

      <Block title={{ zh: "測試集結果", en: "Test Set Results" }}>
        <IntervalChart />
        <ResultTable
          rows={c.testRows}
          caption={{ zh: "ROC-AUC；差值附 95% 區間", en: "ROC-AUC; differences with 95% intervals" }}
        />
        <div className="mt-8"><Points items={c.testPoints} /></div>
      </Block>

      <Block title={{ zh: "關鍵決策", en: "Key Decisions" }}>
        <div className="mt-5 space-y-5">
          {c.decisions.map((d, i) => (
            <div key={i} className="border-t border-dashed border-border pt-4">
              <h3 className="font-serif text-lg font-semibold"><T v={d.title} /></h3>
              <p className="mt-2 text-base leading-relaxed text-foreground/85"><T v={d.body} /></p>
            </div>
          ))}
        </div>
      </Block>

      <Block title={{ zh: "分工", en: "Contributions" }}>
        <Roles roles={c.roles} />
      </Block>

      <Block title={{ zh: "限制", en: "Limitations" }}>
        <Points items={c.limits} />
      </Block>

      <Block title={{ zh: "資料來源與致謝", en: "Data Source and Acknowledgement" }}>
        <p className="mt-5 text-base leading-relaxed text-foreground/85"><T v={c.credit} /></p>
        <p className="mt-3 text-sm">
          <a href={c.datasetUrl} target="_blank" rel="noreferrer" className={`break-all ${link}`}>
            {c.datasetUrl}
          </a>
        </p>
        <p lang="en" className="mt-3 text-sm leading-relaxed text-muted">{c.reference}</p>
      </Block>
    </article>
  );
}
