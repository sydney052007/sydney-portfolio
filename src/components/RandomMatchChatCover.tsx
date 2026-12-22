"use client";

import { T } from "@/lib/i18n";

// Architecture thumbnail for the Random Match Chat card, drawn in HTML so it
// fits any frame shape without cropping. Sizes use container units (cqmin) of
// the frame. In short frames (phones, under 14rem tall) the secondary labels are hidden and the
// main labels are larger, so the text stays readable.
const box = "rounded-[2.2cqmin] border-[0.5cqmin] leading-tight";
const minor = "hidden [@container(min-height:14rem)]:block";

export default function RandomMatchChatCover() {
  return (
    <div className="absolute inset-0 bg-background [container-type:size] [&_p]:text-center!">
      <div className="flex h-full flex-col items-center justify-evenly px-[5cqw] py-[4cqh]">
        <div className={`${box} border-accent bg-accent px-[2cqmin] py-[2.6cqmin] text-background`}>
          <p className="px-[4cqmin] font-serif text-[10cqmin] font-bold [@container(min-height:14rem)]:text-[6.4cqmin]">Server</p>
          <p className={`${minor} mt-[0.6cqmin] text-[4.4cqmin] text-accent-soft`}>
            <T v={{ zh: "配對與裁決", en: "matching · rulings" }} />
          </p>
        </div>

        <div className="relative h-[14cqh] w-full" aria-hidden="true">
          <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M40 0 21 100M60 0 79 100" stroke="var(--accent)" strokeWidth="2" strokeDasharray="6 5" vectorEffect="non-scaling-stroke" fill="none" />
          </svg>
          <span className={`${minor} absolute right-[72%] top-1/2 -translate-y-1/2 text-[3.4cqmin] font-bold text-accent`}>PING</span>
          <span className={`${minor} absolute left-[72%] top-1/2 -translate-y-1/2 text-[3.4cqmin] font-bold text-accent`}>PING</span>
        </div>

        <div className="grid w-full grid-cols-[1fr_minmax(0,0.7fr)_1fr] items-center">
          {[
            { name: "Client A", role: { zh: "主動連線", en: "connects" } },
            null,
            { name: "Client B", role: { zh: "等待連入", en: "listens" } },
          ].map((c, i) =>
            c ? (
              <div key={i} className={`${box} border-accent bg-accent-soft px-[1cqmin] py-[2.6cqmin]`}>
                <p className="whitespace-nowrap font-serif text-[8.4cqmin] font-bold text-foreground [@container(min-height:14rem)]:text-[5.6cqmin]">{c.name}</p>
                <p className={`${minor} mt-[0.6cqmin] text-[4cqmin] text-accent`}><T v={c.role} /></p>
              </div>
            ) : (
              <div key={i}>
                <p className="font-serif text-[7cqmin] font-bold text-[#8a4a18] [@container(min-height:14rem)]:text-[4.6cqmin]">P2P</p>
                <span className="my-[1cqmin] block h-[1.6cqmin] bg-[#b8692a]" />
                <p className={`${minor} text-[3.8cqmin] text-[#8a4a18]`}>keepalive</p>
              </div>
            ),
          )}
        </div>

        <div className={`hidden [@container(min-height:14rem)]:flex flex-wrap justify-center gap-[1.8cqmin]`}>
          {[
            { zh: "猜拳", en: "Rock-paper-scissors" },
            { zh: "四子棋", en: "Connect Four" },
            { zh: "拔河", en: "Tug of war" },
          ].map((g) => (
            <span
              key={g.en}
              className="whitespace-nowrap rounded-full border-[0.4cqmin] border-[#b8692a] bg-[#fff4ea] px-[2.6cqmin] py-[1.2cqmin] text-[4.2cqmin] font-bold text-[#8a4a18]"
            >
              <T v={g} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
