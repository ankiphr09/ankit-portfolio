"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, GitBranch, Layers, Sparkles, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { PROJECTS, SECTION_IDS, type Project } from "@/data/portfolio";

function ProjectCard({
  project,
  onOpen
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group text-left"
      aria-label={`Open project details: ${project.title}`}
    >
      <div className="relative h-full rounded-3xl border border-zinc-200 bg-white/60 p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950/40">
        {project.featured ? (
          <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
            <Sparkles className="size-3.5" /> Featured
          </div>
        ) : null}

        <div className="flex items-start gap-3">
          <div className="mt-0.5 inline-flex size-10 items-center justify-center rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
            <Layers className="size-5 text-zinc-700 dark:text-zinc-300" />
          </div>
          <div className="min-w-0">
            <p className="text-base font-semibold tracking-tight">{project.title}</p>
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              {project.problem}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.slice(0, 6).map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
          {project.tech.length > 6 ? <Badge>+{project.tech.length - 6} more</Badge> : null}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Click to view details</p>
          <span className="text-sm font-medium text-zinc-900 transition group-hover:translate-x-0.5 dark:text-zinc-100">
            →
          </span>
        </div>
      </div>
    </button>
  );
}

function ProjectModal({
  project,
  onClose
}: {
  project: Project;
  onClose: () => void;
}) {
  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] overflow-y-auto bg-black/40 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Project details: ${project.title}`}
    >
      <motion.div
        className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-950"
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 16, opacity: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Project</p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">{project.title}</h3>
          </div>
          <Button type="button" variant="ghost" size="sm" aria-label="Close" onClick={onClose}>
            <X className="size-5" />
          </Button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-xs font-semibold">Problem</p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{project.problem}</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-xs font-semibold">Solution</p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{project.solution}</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-xs font-semibold">Impact</p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{project.impact}</p>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold">Tech stack</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-sm font-semibold">Key features</p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-sm font-semibold">Architecture</p>
            <div className="mt-3 rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-5 dark:border-zinc-700 dark:bg-zinc-900/30">
              <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                Diagram placeholder
              </p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Replace with an image (e.g. `public/diagrams/{project.slug}.png`) or a Mermaid diagram
                later.
              </p>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {project.architectureNotes.map((n) => (
                <li key={n} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          {project.github ? (
            <ButtonLink href={project.github} variant="secondary" external>
              <GitBranch className="size-4" /> GitHub
            </ButtonLink>
          ) : null}
          {project.demo ? (
            <ButtonLink href={project.demo} variant="secondary" external>
              <ExternalLink className="size-4" /> Live demo
            </ButtonLink>
          ) : null}
          <ButtonLink href={`#${SECTION_IDS.contact}`} variant="ghost" onClick={onClose}>
            Let’s discuss this <ExternalLink className="size-4" />
          </ButtonLink>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [selected, setSelected] = React.useState<Project | null>(null);

  const featured = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const rest = PROJECTS.filter((p) => p.slug !== featured.slug);

  return (
    <section
      id={SECTION_IDS.projects}
      className="scroll-mt-20 border-t border-zinc-200/60 py-14 dark:border-zinc-800/60"
    >
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Deep technical projects with measurable impact."
          description="Each project is framed as problem → solution → impact, with architecture notes and key engineering trade-offs."
        />

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="relative overflow-hidden rounded-[2.5rem] border border-zinc-200 bg-white/70 p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-950/80">
                <div className="absolute -right-24 -top-16 h-48 w-48 rounded-full bg-[color:var(--accent)]/10 blur-3xl" />
                <div className="absolute -left-16 bottom-10 h-32 w-32 rounded-full bg-[color:var(--accent-2)]/10 blur-3xl" />

                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                      <Sparkles className="size-4" /> Featured project
                    </div>
                    <h3 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {featured.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                      {featured.impact}
                    </p>
                  </div>
                  <Button type="button" onClick={() => setSelected(featured)}>
                    Open details
                  </Button>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.tech.map((t) => (
                    <Badge key={t} className="bg-zinc-100 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                      {t}
                    </Badge>
                  ))}
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {featured.features.slice(0, 4).map((f) => (
                    <div key={f} className="rounded-3xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-950/70">
                      <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">{f}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <div className="grid gap-4">
              {rest.map((p, idx) => (
                <Reveal key={p.slug} delay={idx * 0.05}>
                  <ProjectCard project={p} onOpen={setSelected} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-5xl rounded-3xl border border-zinc-200 bg-white/60 p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
                <Layers className="size-5 text-zinc-700 dark:text-zinc-300" />
              </span>
              <div>
                <p className="text-sm font-semibold">Want the full technical breakdown?</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  I can share architecture diagrams, trade-offs, and ops learnings.
                </p>
              </div>
            </div>
            <ButtonLink href={`#${SECTION_IDS.contact}`} variant="secondary">
              Contact me <ExternalLink className="size-4" />
            </ButtonLink>
          </div>
        </div>
      </Container>

      <AnimatePresence>{selected ? <ProjectModal project={selected} onClose={() => setSelected(null)} /> : null}</AnimatePresence>
    </section>
  );
}

