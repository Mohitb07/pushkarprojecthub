import type { ProjectItem } from "@/data/portfolio";
import { ComingSoonBadge } from "@/components/ComingSoonBadge";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

/**
 * Selected projects showcase grid, displaying Coming Soon when projects are not yet published.
 */
export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="scroll-mt-20 py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal delayMs={0}>
          <SectionHeading
            eyebrow="02 / Projects"
            title="Selected Work"
            description={
              projects.length > 0
                ? "Hands-on solutions across SQL Server, Power BI, Excel, VBA, and Python."
                : undefined
            }
          />
        </Reveal>

        {projects.length === 0 ? (
          <Reveal delayMs={100}>
            <div className="flex items-center justify-center rounded-2xl border border-border bg-surface/85 p-10">
              <ComingSoonBadge />
            </div>
          </Reveal>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.title} delayMs={index * 90}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface/85 p-6 transition-colors hover:border-accent/60">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {project.title}
                    </h3>
                    {project.featured ? (
                      <span className="rounded-full border border-accent/50 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
                        Featured
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <ul className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-border bg-background/80 px-2.5 py-1 font-mono text-xs text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex items-center gap-4 font-mono text-xs">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent underline-offset-4 hover:underline"
                      >
                        Live Demo ↗
                      </a>
                    ) : null}
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted underline-offset-4 hover:text-foreground hover:underline"
                      >
                        Source ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
