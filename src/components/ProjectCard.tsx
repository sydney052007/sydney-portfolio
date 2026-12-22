"use client";

import Image from "next/image";
import Link from "next/link";
import { T, useLang } from "@/lib/i18n";
import type { Project } from "@/data/projects";
import RandomMatchChatCover from "@/components/RandomMatchChatCover";
import KnowledgeTracingCover from "@/components/KnowledgeTracingCover";

// Thumbnails drawn as components instead of images, keyed by Project.cover.
const covers: Record<string, () => React.JSX.Element> = {
  "random-match-chat": RandomMatchChatCover,
  "knowledge-tracing": KnowledgeTracingCover,
};

export default function ProjectCard({
  project,
  index,
  wide = false,
}: {
  project: Project;
  index: number;
  wide?: boolean;
}) {
  const { t } = useLang();
  const featured = Boolean(project.livePreview || project.image);
  const name = t(project.name);
  const number = String(index + 1).padStart(2, "0");

  if (featured) {
    return (
      <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-background md:col-span-2 md:flex-row">
        {project.image && project.detail ? (
          <Link
            href={project.detail}
            aria-label={t({ zh: `${name} 詳細內容`, en: `${name} case study` })}
            className="relative aspect-[16/10] w-full shrink-0 md:aspect-auto md:w-1/2"
          >
            <div className="absolute inset-3 overflow-hidden rounded-xl border border-accent/20 shadow-[0_1px_2px_rgba(28,26,23,0.06),0_8px_20px_-8px_rgba(28,26,23,0.15)]">
              {project.cover && covers[project.cover] ? (
                <div role="img" aria-label={t(project.image.alt)} className="absolute inset-0">
                  {covers[project.cover]()}
                </div>
              ) : (
                <Image
                  src={project.image.src}
                  alt={t(project.image.alt)}
                  fill
                  sizes="(min-width: 768px) 480px, 90vw"
                  className="object-cover"
                />
              )}
            </div>
          </Link>
        ) : (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            aria-label={t({ zh: `前往 ${name}`, en: `Open ${name}` })}
            className="relative aspect-[16/10] w-full shrink-0 md:aspect-auto md:w-1/2"
          >
            <div className="absolute inset-3 overflow-hidden rounded-xl border border-accent/20 shadow-[0_1px_2px_rgba(28,26,23,0.06),0_8px_20px_-8px_rgba(28,26,23,0.15)]">
              {/* Live, always-up-to-date preview of the deployed demo, shrunk down
                  (250% size scaled to 40%) so more of the page is visible than a
                  1:1 iframe would show. The iframe itself stays non-interactive
                  (pointer-events-none) so clicks fall through to the surrounding
                  <a>, which opens the real site — same destination as "Demo" below. */}
              <div className="pointer-events-none absolute left-0 top-0 h-[250%] w-[250%] origin-top-left scale-[0.4]">
                <iframe
                  src={project.demo}
                  title={t({ zh: `${name} 即時預覽`, en: `${name} live preview` })}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </a>
        )}

        <div className="flex flex-1 flex-col p-6 md:w-1/2">
          <div className="flex items-start justify-between gap-3">
            <span className="font-serif text-xs text-accent">{number}</span>
            {project.statusLabel && (
              <span className="shrink-0 rounded-full bg-foreground/5 px-2.5 py-1 text-xs text-muted">
                {t(project.statusLabel)}
              </span>
            )}
          </div>

          <h3 className="mt-2 font-serif text-xl font-semibold leading-snug">
            <T v={project.name} />
          </h3>

          <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/80">
            <T v={project.description} />
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((tech, i) => (
              <span
                key={i}
                className="rounded-full bg-foreground/5 px-2.5 py-1 text-xs text-foreground/70"
              >
                {t(tech)}
              </span>
            ))}
          </div>

          <div className="mt-5 flex gap-5 text-sm">
            {project.detail && (
              <Link
                href={project.detail}
                className="font-medium text-accent underline underline-offset-4 hover:text-accent-strong"
              >
                {t({ zh: "詳細內容", en: "Case study" })}
              </Link>
            )}
            {project.download && (
              <a
                href={project.download}
                download
                className="font-medium text-accent underline underline-offset-4 hover:text-accent-strong"
              >
                {t({ zh: "下載程式碼", en: "Source (ZIP)" })}
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-accent underline underline-offset-4 hover:text-accent-strong"
              >
                GitHub
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-accent underline underline-offset-4 hover:text-accent-strong"
              >
                Demo
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`flex flex-col border-t border-dashed border-border pt-5 ${
        wide ? "md:col-span-2" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="font-serif text-xs text-muted">{number}</span>
        {project.statusLabel && (
          <span className="shrink-0 rounded-full bg-foreground/5 px-2.5 py-1 text-xs text-muted">
            {t(project.statusLabel)}
          </span>
        )}
      </div>

      <h3 className="mt-2 font-serif text-base font-semibold leading-snug">
        <T v={project.name} />
      </h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/75">
        <T v={project.description} />
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {project.tech.map((tech, i) => (
          <span
            key={i}
            className="rounded-full bg-foreground/5 px-2.5 py-1 text-xs text-foreground/70"
          >
            {t(tech)}
          </span>
        ))}
      </div>

      <div className="mt-4 flex gap-5 text-sm">
        {project.detail && (
          <Link
            href={project.detail}
            className="font-medium text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            {t({ zh: "詳細內容", en: "Case study" })}
          </Link>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            GitHub
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            Demo
          </a>
        )}
      </div>
    </article>
  );
}
