"use client";

import { Container } from "@/components/ui/container";
import { SITE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/60 py-10 dark:border-zinc-800/60">
      <Container className="flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          © {new Date().getFullYear()} {SITE.name}. Built with Next.js, Tailwind, and Motion.
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          <a className="underline-offset-4 hover:underline" href={SITE.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>{" "}
          ·{" "}
          <a className="underline-offset-4 hover:underline" href={SITE.links.email}>
            Email
          </a>
        </p>
      </Container>
    </footer>
  );
}

