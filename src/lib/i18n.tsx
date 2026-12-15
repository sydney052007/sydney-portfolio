"use client";

import { useEffect, useSyncExternalStore } from "react";

export type Lang = "zh" | "en";
// Plain strings are language-neutral (tech names, URLs); use {zh, en} otherwise.
export type Text = string | { zh: string; en: string };

const KEY = "lang";
const listeners = new Set<() => void>();
let current: Lang | null = null;

// Order: ?lang=en in the URL (shareable link) > last choice > Chinese.
function read(): Lang {
  if (current) return current;
  let value = new URLSearchParams(window.location.search).get("lang");
  const fromUrl = value === "en" || value === "zh";
  try {
    if (fromUrl) window.localStorage.setItem(KEY, value as Lang);
    else value = window.localStorage.getItem(KEY);
  } catch {
    // Storage can be blocked; fall through to the URL value or Chinese.
  }
  current = value === "en" ? "en" : "zh";
  return current;
}

export function setLang(lang: Lang) {
  current = lang;
  try {
    window.localStorage.setItem(KEY, lang);
  } catch {
    // Storage can be blocked; the choice still holds until reload.
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function useLang() {
  const lang = useSyncExternalStore<Lang>(subscribe, read, () => "zh");
  const t = (text: Text) => (typeof text === "string" ? text : text[lang]);
  return { lang, t };
}

// Browsers' text-wrap: pretty does not protect Chinese, so the last few
// characters are kept on one line. Returns the index where that tail starts.
function tailStart(text: string) {
  if (text.length < 10 || !/[\u4e00-\u9fff]/.test(text)) return text.length;
  // "Topic：subtitle" breaks best right after the colon.
  const colon = text.lastIndexOf("：");
  if (colon > 0 && text.length - colon <= 9 && text.length - colon > 3) return colon + 1;
  let i = text.length - 5;
  const joined = /[A-Za-z0-9.%+\-/ ]/; // do not cut through Latin words or numbers
  const noStart = /[，。、；：！？）」』〉》]/; // may not begin a line
  while (
    i > 0 &&
    text.length - i < 14 &&
    (noStart.test(text[i]) ||
      noStart.test(text[i + 1]) || (joined.test(text[i]) && joined.test(text[i - 1])))
  ) {
    i--;
  }
  return i;
}

/** Bilingual text usable from server components. */
export function T({ v }: { v: Text }) {
  const { t } = useLang();
  const text = t(v);
  const i = tailStart(text);
  if (i >= text.length) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="whitespace-nowrap">{text.slice(i)}</span>
    </>
  );
}

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang } = useLang();

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "zh-Hant";
  }, [lang]);

  return (
    <div
      role="group"
      aria-label="Language / 語言"
      className={`flex items-center gap-1.5 whitespace-nowrap text-sm ${className}`}
    >
      {(["zh", "en"] as const).map((code, i) => (
        <span key={code} className="flex items-center gap-1.5">
          {i > 0 && (
            <span aria-hidden="true" className="text-border">
              /
            </span>
          )}
          <button
            type="button"
            lang={code === "zh" ? "zh-Hant" : "en"}
            aria-pressed={lang === code}
            onClick={() => setLang(code)}
            className={`py-1 transition-colors hover:text-accent ${
              lang === code ? "font-semibold text-accent" : "text-muted"
            }`}
          >
            {code === "zh" ? "中文" : "EN"}
          </button>
        </span>
      ))}
    </div>
  );
}

/** "中文 English" pair in Chinese mode, English alone in English mode. */
export function Bilingual({
  zh,
  en,
  subClass = "text-muted",
}: {
  zh: string;
  en: string;
  subClass?: string;
}) {
  const { lang } = useLang();
  if (lang === "en") return <>{en}</>;
  return (
    <>
      {zh} <span className={subClass}>{en}</span>
    </>
  );
}
