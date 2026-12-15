import type { Metadata } from "next";
import Link from "next/link";
import { T, type Text } from "@/lib/i18n";
import { Block, Points, Roles } from "@/components/CaseParts";
import * as c from "@/data/randomMatchChatCase";

export const metadata: Metadata = {
  title: "Random Match Chat 隨機配對聊天器 — 陳詠歆 / Sydney Chen",
};

const link = "font-medium text-accent underline underline-offset-4 hover:text-accent-strong";
const box = "rounded-lg border border-accent/30 bg-accent-soft px-2 py-4 text-center sm:px-3";

function Rows({ rows }: { rows: { label: Text; value: Text }[] }) {
  return (
    <dl className="mt-5 text-base leading-relaxed">
      {rows.map((row, i) => (
        <div key={i} className="border-t border-dashed border-border py-3 sm:grid sm:grid-cols-[12rem_1fr] sm:gap-4">
          <dt className="text-muted"><T v={row.label} /></dt>
          <dd className="text-foreground/85"><T v={row.value} /></dd>
        </div>
      ))}
    </dl>
  );
}

function ArchitectureDiagram() {
  return (
    <figure className="mt-8">
      <figcaption className="text-sm text-muted">
        <T
          v={{
            zh: "系統架構（虛線為協調用連線，實線為 P2P 直連）",
            en: "System architecture (dashed: coordination, solid: direct P2P)",
          }}
        />
      </figcaption>
      <div className="mx-auto mt-5 max-w-2xl text-sm [&_p]:text-center!">
        <div className={`${box} mx-auto w-3/5`}>
          <p className="font-serif text-lg font-semibold text-accent">Server</p>
          <p className="mt-1 text-foreground/75"><T v={{ zh: "配對與裁決", en: "Matching and rulings" }} /></p>
        </div>
        <div className="mx-auto grid w-3/5 grid-cols-2">
          {[0, 1].map((i) => (
            <span key={i} className="mx-auto h-14 border-l-2 border-dashed border-accent/60" aria-hidden="true" />
          ))}
        </div>
        <div className="grid grid-cols-[1fr_2rem_1fr] sm:grid-cols-[1fr_8rem_1fr] items-center">
          <div className={box}>
            <p className="whitespace-nowrap font-serif text-lg font-semibold text-accent">Client A</p>
            <p className="mt-1 text-foreground/75"><T v={{ zh: "主動連線", en: "Connects" }} /></p>
          </div>
          <span className="border-t-4 border-accent" aria-hidden="true" />
          <div className={box}>
            <p className="whitespace-nowrap font-serif text-lg font-semibold text-accent">Client B</p>
            <p className="mt-1 text-foreground/75"><T v={{ zh: "等待連入", en: "Listens" }} /></p>
          </div>
        </div>
        <p className="mt-3 text-center text-foreground/75">
          <T v={{ zh: "P2P 直連：聊天、遊戲、回合表態", en: "Direct P2P: chat, games, round votes" }} />
        </p>
      </div>
    </figure>
  );
}

export default function RandomMatchChatPage() {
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
      <a href={c.sourceUrl} download className={`mt-5 inline-block text-sm ${link}`}>
        <T v={{ zh: "下載完整程式碼（ZIP，128 KB）", en: "Download full source (ZIP, 128 KB)" }} />
      </a>

      <Block title={{ zh: "目的", en: "Purpose" }}>
        <Points items={c.purpose} />
      </Block>

      <Block title={{ zh: "系統架構", en: "System Architecture" }}>
        <ArchitectureDiagram />
        <div className="mt-8"><Rows rows={c.architecture} /></div>
      </Block>

      <Block title={{ zh: "通訊協定", en: "Protocol" }}>
        <p className="mt-5 text-base leading-relaxed text-foreground/85"><T v={c.protocolIntro} /></p>
        <ol className="mt-5 text-base leading-relaxed">
          {c.flow.map((step, i) => (
            <li key={step.message} className="grid grid-cols-[2rem_1fr] gap-x-3 border-t border-dashed border-border py-3">
              <span className="font-serif text-accent">{i + 1}</span>
              <div className="sm:grid sm:grid-cols-[13rem_1fr] sm:gap-4">
                <div>
                  <p className="font-mono text-sm font-semibold leading-relaxed">{step.message}</p>
                  <p className="text-sm text-muted"><T v={step.route} /></p>
                </div>
                <p className="mt-1 text-foreground/85 sm:mt-0"><T v={step.body} /></p>
              </div>
            </li>
          ))}
        </ol>
      </Block>

      <Block title={{ zh: "關鍵決策與理由", en: "Key Decisions and Rationale" }}>
        <div className="mt-5 space-y-5">
          {c.decisions.map((d, i) => (
            <div key={i} className="border-t border-dashed border-border pt-4">
              <h3 className="font-serif text-lg font-semibold"><T v={d.title} /></h3>
              <p className="mt-2 text-base leading-relaxed text-foreground/85"><T v={d.body} /></p>
            </div>
          ))}
        </div>
      </Block>

      <Block title={{ zh: "測試方式", en: "Test Method" }}>
        <Points items={c.testMethod} />
      </Block>

      <Block title={{ zh: "測試結果", en: "Test Results" }}>
        <Rows rows={c.testRows} />
        <p className="mt-5 text-sm leading-relaxed text-muted"><T v={c.testNote} /></p>
      </Block>

      <Block title={{ zh: "問題與解法", en: "Problems and Solutions" }}>
        <div className="mt-5 space-y-5">
          {c.issues.map((item, i) => (
            <div key={i} className="border-t border-dashed border-border pt-4">
              <h3 className="font-serif text-lg font-semibold"><T v={item.title} /></h3>
              <dl className="mt-2 space-y-2 text-base leading-relaxed">
                {[
                  { label: { zh: "問題", en: "Problem" }, value: item.problem },
                  { label: { zh: "解法", en: "Solution" }, value: item.solution },
                ].map((row) => (
                  <div key={row.label.en} className="sm:grid sm:grid-cols-[5rem_1fr] sm:gap-4">
                    <dt className="text-muted"><T v={row.label} /></dt>
                    <dd className="text-foreground/85"><T v={row.value} /></dd>
                  </div>
                ))}
              </dl>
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
    </article>
  );
}
