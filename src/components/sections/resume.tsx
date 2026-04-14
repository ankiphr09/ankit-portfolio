"use client";

import { Download, FileText } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { SECTION_IDS, SITE } from "@/data/portfolio";

export function ResumeSection() {
  return (
    <section
      id={SECTION_IDS.resume}
      className="scroll-mt-20 border-t border-zinc-200/60 py-14 dark:border-zinc-800/60"
    >
      <Container>
        <SectionHeading
          eyebrow="Resume"
          title="Download the PDF or preview it here."
          description="Optimized for ATS and recruiter scanning."
        />

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="rounded-3xl border border-zinc-200 bg-white/60 p-6 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950/40">
              <div className="flex flex-col items-center gap-3">
                <div className="inline-flex size-10 items-center justify-center rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
                  <FileText className="size-5 text-zinc-700 dark:text-zinc-300" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Resume.pdf</p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Latest version</p>
                </div>
              </div>

              <div className="mt-6">
                <ButtonLink href={SITE.links.resume} external size="lg">
                  Download <Download className="size-4" />
                </ButtonLink>
              </div>

              <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
                Tip: replace the file at <span className="font-mono">public/resume.pdf</span> to update
                instantly.
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.05}>
            <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
                <p className="text-sm font-semibold">Preview</p>
                <a
                  href={SITE.links.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                >
                  Open in new tab
                </a>
              </div>
              <div className="h-[70vh] bg-white dark:bg-zinc-950">
                <object data={SITE.links.resume} type="application/pdf" className="h-full w-full">
                  <div className="p-6 text-sm text-zinc-600 dark:text-zinc-400">
                    Your browser can’t display the PDF preview.{" "}
                    <a
                      href={SITE.links.resume}
                      target="_blank"
                      rel="noreferrer"
                      className="underline"
                    >
                      Click here to open it
                    </a>
                    .
                  </div>
                </object>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

