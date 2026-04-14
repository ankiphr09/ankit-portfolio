"use client";

import { Reveal } from "@/components/ui/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ABOUT, EXPERIENCE, SECTION_IDS } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id={SECTION_IDS.about} className="scroll-mt-20 border-t border-zinc-200/60 py-14 dark:border-zinc-800/60">
      <Container>
        <SectionHeading
          eyebrow="About"
          title="Backend-first data engineering, now pushing into ML & AI."
          description="I build systems that don’t just work in demos—they keep working in production."
        />

        <div className="mx-auto mt-10 grid max-w-5xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 text-left">
            <Reveal>
              <p className="max-w-3xl text-pretty text-sm leading-6 text-zinc-600 dark:text-zinc-400 sm:text-base">
                <span className="font-medium text-zinc-900 dark:text-zinc-100">{ABOUT.headline}</span>
              </p>
              <div className="mt-5 max-w-3xl space-y-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400 sm:text-base">
                {ABOUT.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.05}>
              <div className="mx-auto max-w-xl rounded-3xl border border-zinc-200 bg-white/60 p-6 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950/40">
                <p className="text-sm font-semibold">Core strengths</p>
                <div className="mt-4 grid gap-4">
                  {ABOUT.strengths.map((s) => (
                    <div key={s.label} className="flex flex-col items-center gap-2">
                      <div className="inline-flex size-9 items-center justify-center rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
                        <s.icon className="size-4 text-zinc-700 dark:text-zinc-300" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{s.label}</p>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">{s.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-12">
          <Reveal>
            <p className="text-center text-sm font-semibold">Career timeline</p>
            <div className="mx-auto mt-4 grid max-w-5xl gap-3">
              {EXPERIENCE.map((e) => (
                <div
                  key={`${e.company}-${e.role}-${e.start}`}
                  className="rounded-2xl border border-zinc-200 bg-white/60 p-5 dark:border-zinc-800 dark:bg-zinc-950/40"
                >
                  <div className="flex flex-col gap-3 text-left sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1">
                      <p className="font-medium text-balance">
                        {e.role} <span className="text-zinc-500 dark:text-zinc-400">· {e.company}</span>
                      </p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">{e.location}</p>
                    </div>
                    <p className="whitespace-nowrap rounded-full border border-zinc-200 bg-white px-3 py-1 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                      {e.start} — {e.end}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

