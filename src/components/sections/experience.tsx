"use client";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { EXPERIENCE, SECTION_IDS } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id={SECTION_IDS.experience}
      className="scroll-mt-20 border-t border-zinc-200/60 py-14 dark:border-zinc-800/60"
    >
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Enterprise-scale delivery with measurable outcomes."
          description="A timeline of roles, responsibilities, and impact—optimized for recruiter scanning."
        />

        <div className="mx-auto mt-10 grid max-w-5xl gap-4">
          {EXPERIENCE.map((e, idx) => (
            <Reveal key={`${e.company}-${e.role}-${e.start}`} delay={idx * 0.04}>
              <div className="rounded-3xl border border-zinc-200 bg-white/60 p-6 text-left shadow-sm dark:border-zinc-800 dark:bg-zinc-950/40">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <p className="text-lg font-semibold tracking-tight">{e.role}</p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {e.company} • {e.location}
                    </p>
                  </div>
                  <p className="whitespace-nowrap rounded-full border border-zinc-200 bg-white px-3 py-1 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                    {e.start} — {e.end}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {e.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1 size-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                      <span className="text-pretty">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

