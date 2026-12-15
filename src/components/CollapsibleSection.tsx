"use client";

import { useState, type ReactNode } from "react";
import { useLang, type Text } from "@/lib/i18n";

type Props = {
  title: Text;
  defaultOpen?: boolean;
  children: ReactNode;
};

export default function CollapsibleSection({
  title,
  defaultOpen = true,
  children,
}: Props) {
  const { t } = useLang();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-baseline gap-2.5 text-left"
      >
        <span className="font-serif text-sm italic text-accent">
          {t(title)}
        </span>
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
        <span className="shrink-0 text-xs text-muted">
          {open
            ? t({ zh: "收合 −", en: "Hide −" })
            : t({ zh: "展開 +", en: "Show +" })}
        </span>
      </button>
      {open && <div className="page-fade-in">{children}</div>}
    </div>
  );
}
