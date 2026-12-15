import type { Metadata } from "next";
import Link from "next/link";
import { Block, Points, Roles } from "@/components/CaseParts";
import CaseImage from "@/components/CaseImage";
import { T } from "@/lib/i18n";
import { lessons, limits, roles, routingRuns, trials } from "@/data/pcbCase";

export const metadata: Metadata = {
  title: "AI × PCB — 陳詠歆 / Sydney Chen",
};

export default function PcbCasePage() {
  return (
    <article className="py-20">
      <Link
        href="/projects"
        className="text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-strong"
      >
        ← <T v={{ zh: "作品集", en: "Projects" }} />
      </Link>
      <h1 className="mt-6 break-keep font-serif text-3xl font-semibold leading-tight sm:text-4xl sm:leading-tight">
        <T
          v={{
            zh: "AI 輔助電路板設計：KiCad 前期測試",
            en: "AI-Assisted Circuit Board Design: Preliminary Tests in KiCad",
          }}
        />
      </h1>
      <p className="mt-6 text-base leading-8 text-foreground/90 sm:text-lg sm:leading-9">
        <T
          v={{
            zh: "本測試評估 AI 能否依需求規格完成可供板廠使用的製造檔。以 Claude Code 搭配開源軟體 KiCad 完成三塊電路板，僅使用公開資料。",
            en: "These tests evaluate whether AI can produce fabrication files from a requirements specification. Three boards were completed with Claude Code and the open-source software KiCad, using public data only.",
          }}
        />
      </p>

      <Block title={{ zh: "分工", en: "Division of work" }}>
        <Roles roles={roles} />
      </Block>

      {trials.map((trial) => (
        <section key={trial.id} id={trial.id} className="mt-16">
          <p className="font-serif text-sm text-accent">{trial.label}</p>
          <h2 className="mt-1 break-keep font-serif text-2xl font-semibold leading-snug">
            <T v={trial.title} />
          </h2>
          <p className="mt-4 text-base leading-relaxed text-foreground/85">
            <T v={trial.summary} />
          </p>
          <div
            className={
              trial.images.length === 1
                ? "mt-6 grid items-start gap-8 lg:grid-cols-[1fr_22rem]"
                : "mt-6"
            }
          >
          <dl className="text-sm">
            {trial.facts.map((fact, i) => (
              <div
                key={i}
                className="grid gap-x-6 gap-y-1 border-t border-dashed border-border py-3 sm:grid-cols-[14rem_1fr]"
              >
                <dt className="text-muted">
                  <T v={fact.k} />
                </dt>
                <dd>
                  <T v={fact.v} />
                </dd>
              </div>
            ))}
          </dl>
            {trial.images.length === 1 && <CaseImage image={trial.images[0]} />}
          </div>

          {trial.id === "trial-2" && (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="pb-2 text-left text-muted">
                  <T v={{ zh: "四次佈線，修改逐次累加", en: "Four routing runs, changes cumulative" }} />
                </caption>
                <thead className="border-b border-border text-xs text-muted">
                  <tr>
                    <th className="py-2 pr-4 font-medium"><T v={{ zh: "修改", en: "Change" }} /></th>
                    <th className="whitespace-nowrap py-2 pr-4 font-medium"><T v={{ zh: "完成率", en: "Routed" }} /></th>
                    <th className="whitespace-nowrap py-2 pr-4 font-medium"><T v={{ zh: "DRC 錯誤", en: "DRC errors" }} /></th>
                    <th className="whitespace-nowrap py-2 font-medium"><T v={{ zh: "判定", en: "Verdict" }} /></th>
                  </tr>
                </thead>
                <tbody>
                  {routingRuns.map((run, i) => (
                    <tr key={i} className="border-b border-dashed border-border align-top">
                      <td className="py-2.5 pr-4"><T v={run.change} /></td>
                      <td className="py-2.5 pr-4 tabular-nums">{run.done}</td>
                      <td className="py-2.5 pr-4 tabular-nums">{run.drc}</td>
                      <td className={`whitespace-nowrap py-2.5 ${run.pass ? "font-medium text-accent" : "text-muted"}`}>
                        <T v={run.pass ? { zh: "通過", en: "Pass" } : { zh: "不通過", en: "Fail" }} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {trial.images.length > 1 && (
            <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
              {trial.images.map((image) => (
                <CaseImage key={image.src} image={image} />
              ))}
            </div>
          )}
        </section>
      ))}

      <Block title={{ zh: "發現", en: "Findings" }}>
        <Points items={lessons} />
      </Block>
      <Block title={{ zh: "限制", en: "Limitations" }}>
        <Points items={limits} />
      </Block>
    </article>
  );
}
