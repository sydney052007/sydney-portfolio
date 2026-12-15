import type { Metadata } from "next";
import { projects, type Project } from "@/data/projects";
import { T } from "@/lib/i18n";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Projects 作品集 — 陳詠歆 / Sydney Chen",
};

// Lays out cards in source order (no CSS grid-auto-flow: dense, which fills
// gaps by pulling later cards up and breaks the 01/02/03 reading order).
// A compact card (no live preview or image) only takes half width if the very next
// card is compact too, so it can pair with it without leaving a gap.
const isFeatured = (p: Project) => Boolean(p.livePreview || p.image);

function layoutProjects(items: Project[]) {
  const layout: { project: Project; index: number; wide: boolean }[] = [];
  let i = 0;
  while (i < items.length) {
    const project = items[i];
    const next = items[i + 1];
    if (!isFeatured(project) && next && !isFeatured(next)) {
      layout.push({ project, index: i, wide: false });
      layout.push({ project: next, index: i + 1, wide: false });
      i += 2;
    } else {
      layout.push({ project, index: i, wide: true });
      i += 1;
    }
  }
  return layout;
}

export default function ProjectsPage() {
  return (
    <section className="py-20">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
        Selected Work
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">
        <T v={{ zh: "作品集", en: "Projects" }} />
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        <T
          v={{
            zh: "八個主要專案，涵蓋機器學習、網路程式、交易平台、資料分析與生成式 AI、語音導覽、企業內部系統、行動應用與 AI 輔助電路板設計。",
            en: "Eight projects: machine learning, network programming, a marketplace, data analysis with generative AI, an audio guide, an internal business system, a mobile app and AI-assisted circuit board design.",
          }}
        />
      </p>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {layoutProjects(projects).map(({ project, index, wide }) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            wide={wide}
          />
        ))}
      </div>
    </section>
  );
}
