"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { METRICS, PROJECTS, SECTION_IDS, SITE } from "@/data/portfolio";

export function HeroSection() {
  const featuredProject = PROJECTS.find((project) => project.featured) ?? PROJECTS[0];

  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-gradient-to-b from-indigo-100/80 via-cyan-100/40 to-transparent blur-3xl dark:from-indigo-500/15 dark:via-cyan-400/10" />
      <div aria-hidden className="absolute left-1/2 top-0 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-indigo-200/30 blur-3xl dark:bg-cyan-400/10" />

      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] items-center">
          <div className="relative">
            <div className="mb-8 flex items-center gap-4">
              <div className="relative h-24 w-24 overflow-hidden rounded-full border border-zinc-200 bg-white/80 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/40">
                <Image
                  src={SITE.profileImage}
                  alt={`${SITE.name} profile`}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="text-sm uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400">
                Portfolio
              </div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="text-[3.35rem] leading-none tracking-[-0.04em] text-zinc-950 dark:text-zinc-50 sm:text-[4.5rem]"
            >
              Data Engineer <span className="text-[color:var(--accent)]">+</span> BI Analyst
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.08 }}
              className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300"
            >
              I build high-performance data platforms and scalable analytics systems with a
              production-first mindset. Today that work is expanding into ML, RAG, and end-to-end AI
              delivery.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.16 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <ButtonLink href={`#${SECTION_IDS.projects}`} size="lg">
                View projects <ArrowRight className="size-4" />
              </ButtonLink>
              <ButtonLink href={SITE.links.resume} variant="secondary" size="lg" external>
                Download resume <Download className="size-4" />
              </ButtonLink>
              <ButtonLink href={`#${SECTION_IDS.contact}`} variant="ghost" size="lg">
                Contact me <Mail className="size-4" />
              </ButtonLink>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.2 }}
              className="mt-12 grid gap-3 sm:grid-cols-2"
            >
              {METRICS.map((m) => (
                <div
                  key={m.label}
                  className="rounded-3xl border border-zinc-200 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/55"
                >
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
                    {m.label}
                  </p>
                  <p className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {m.value}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.12 }}
              className="relative overflow-hidden rounded-[2.5rem] border border-zinc-200 bg-white/80 p-6 shadow-[0_40px_120px_rgba(15,23,42,0.08)] dark:border-zinc-800 dark:bg-zinc-950/90"
            >
              <div className="absolute -right-16 top-8 h-48 w-48 rounded-full bg-[color:var(--accent)]/20 blur-3xl" />
              <div className="absolute -left-16 top-20 h-44 w-44 rounded-full bg-[color:var(--accent-2)]/20 blur-3xl" />

              <div className="flex items-center justify-between gap-4 rounded-3xl bg-zinc-950 p-5 text-white shadow-lg">
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-zinc-400">Featured project</p>
                  <h2 className="mt-2 text-2xl font-semibold">{featuredProject.title}</h2>
                </div>
                <span className="rounded-2xl bg-white/10 px-3 py-2 text-xs uppercase tracking-[0.2em] text-zinc-200">
                  01
                </span>
              </div>

              <div className="mt-6 rounded-[2rem] border border-zinc-200/60 bg-zinc-950 p-8 text-white shadow-inner dark:border-zinc-700">
                <div className="flex items-center justify-between gap-3 text-sm text-cyan-300">
                  <span>{featuredProject.title}</span>
                  <span>Project</span>
                </div>
                <div className="mt-6 space-y-4">
                  <div className="rounded-3xl bg-white/10 p-4 text-sm leading-6">
                    {featuredProject.problem}
                  </div>
                  <div className="rounded-3xl bg-white/10 p-4 text-sm leading-6">
                    {featuredProject.impact}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {featuredProject.tech.slice(0, 6).map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center justify-center rounded-2xl bg-zinc-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-800 dark:bg-white/10 dark:text-zinc-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}