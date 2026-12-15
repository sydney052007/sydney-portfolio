import type { ReactNode } from "react";
import { T, type Text } from "@/lib/i18n";

export function Block({ title, children }: { title: Text; children: ReactNode }) {
  return (
    <section className="mt-16">
      <h2 className="font-serif text-2xl font-semibold">
        <T v={title} />
      </h2>
      {children}
    </section>
  );
}

export function Points({ items }: { items: Text[] }) {
  return (
    <ul className="mt-5 space-y-3 text-base leading-relaxed text-foreground/85">
      {items.map((item, i) => (
        <li key={i} className="border-t border-dashed border-border pt-3">
          <T v={item} />
        </li>
      ))}
    </ul>
  );
}

export function Roles({ roles }: { roles: { who: Text; items: Text[] }[] }) {
  return (
    <div className="mt-6 grid gap-8 md:grid-cols-2">
      {roles.map((role, i) => (
        <div key={i}>
          <h3 className="font-serif text-lg font-semibold text-accent">
            <T v={role.who} />
          </h3>
          <Points items={role.items} />
        </div>
      ))}
    </div>
  );
}
