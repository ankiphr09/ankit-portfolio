"use client";

import { ArrowUpRight, BookOpen } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { BLOG_PLACEHOLDERS, SECTION_IDS } from "@/data/portfolio";

export function BlogSection() {
  return (
    <section
      id={SECTION_IDS.blog}
      className="scroll-mt-20 border-t border-zinc-200/60 py-14 dark:border-zinc-800/60"
    >
      <Container>
        <SectionHeading
          eyebrow="Blog"
          title="Writing (coming soon)."
          description="I’ll share deep dives on data reliability, ML engineering, and AI system design."
        />

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 lg:grid-cols-3">
          {BLOG_PLACEHOLDERS.map((post, idx) => (
            <Reveal key={post.title} delay={idx * 0.04}>
              <div className="rounded-3xl border border-zinc-200 bg-white/60 p-6 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950/40">
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex size-10 items-center justify-center rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
                    <BookOpen className="size-5 text-zinc-700 dark:text-zinc-300" />
                  </div>
                  <Badge>{post.tag}</Badge>
                </div>
                <p className="mt-4 text-base font-semibold tracking-tight">{post.title}</p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{post.date}</p>
                <div className="mt-6 inline-flex items-center justify-center gap-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Read soon <ArrowUpRight className="size-4" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

