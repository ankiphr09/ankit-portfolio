"use client";

import { Quote } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { TESTIMONIALS, SECTION_IDS } from "@/data/portfolio";

export function TestimonialsSection() {
  return (
    <section
      id={SECTION_IDS.testimonials}
      className="scroll-mt-20 border-t border-zinc-200/60 py-14 dark:border-zinc-800/60"
    >
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="What teammates value."
          description="Placeholder references for now—swap in real recommendations later."
        />

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 lg:grid-cols-2">
          {TESTIMONIALS.map((t, idx) => (
            <Reveal key={t.quote} delay={idx * 0.05}>
              <div className="rounded-3xl border border-zinc-200 bg-white/60 p-6 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950/40">
                <div className="flex flex-col items-center gap-3">
                  <div className="inline-flex size-10 items-center justify-center rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
                    <Quote className="size-5 text-zinc-700 dark:text-zinc-300" />
                  </div>
                  <div>
                    <p className="text-sm leading-6 text-zinc-700 dark:text-zinc-300">“{t.quote}”</p>
                    <p className="mt-4 text-sm font-semibold">{t.name}</p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">{t.company}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

