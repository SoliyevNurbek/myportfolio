"use client";

import { useSite } from "@/components/providers/site-provider";
import { ProjectCard } from "@/components/shared/project-card";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { uiContent } from "@/data/ui-translations";

export function ProjectsSection() {
  const { content, locale } = useSite();
  const ui = uiContent[locale];

  return (
    <section id="systems" className="section-shell">
      <Reveal>
        <SectionHeading
          eyebrow={content.projects.eyebrow}
          title={content.projects.title}
          description={content.projects.description}
        />
      </Reveal>

      <div className="mt-14 space-y-6">
        {content.projects.items.map((project, index) => (
          <Reveal key={project.title} delay={index * 0.1}>
            <ProjectCard
              title={project.title}
              category={project.category}
              year={project.year}
              problem={project.problem}
              solution={project.solution}
              impact={project.impact}
              stack={project.stack}
              metrics={project.metrics}
              repoUrl={project.repoUrl}
              accent={project.accent}
              labels={{
                problem: content.projects.problemLabel,
                solution: content.projects.solutionLabel,
                impact: content.projects.impactLabel,
                preview: ui.projects.previewLabel,
                sampleMetric: ui.projects.sampleMetricLabel,
                repo: content.projects.repoCta
              }}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
