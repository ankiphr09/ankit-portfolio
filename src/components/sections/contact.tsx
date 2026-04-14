"use client";

import * as React from "react";
import { GitBranch, Link2, Mail, Send } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button, ButtonLink } from "@/components/ui/button";
import { SECTION_IDS, SITE } from "@/data/portfolio";

type State = { status: "idle" | "sending" | "sent" | "error"; message?: string };

export function ContactSection() {
  const [state, setState] = React.useState<State>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? "")
    };

    setState({ status: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Request failed");
      setState({ status: "sent", message: "Message sent. I’ll get back to you soon." });
      form.reset();
    } catch {
      setState({ status: "error", message: "Something went wrong. Please email me directly." });
    }
  }

  return (
    <section
      id={SECTION_IDS.contact}
      className="scroll-mt-20 border-t border-zinc-200/60 py-14 dark:border-zinc-800/60"
    >
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something reliable."
          description="If you’re hiring for Data Engineering, Data Science, or AI Engineering roles, I’d love to connect."
        />

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="rounded-3xl border border-zinc-200 bg-white/60 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/40">
              <p className="text-sm font-semibold">Links</p>
              <div className="mt-4 grid gap-2">
                <ButtonLink href={SITE.links.linkedin} variant="secondary" external className="justify-start">
                  <Link2 className="size-4" /> LinkedIn
                </ButtonLink>
                <ButtonLink href={SITE.links.github} variant="secondary" external className="justify-start">
                  <GitBranch className="size-4" /> GitHub
                </ButtonLink>
                <ButtonLink href={SITE.links.email} variant="secondary" external className="justify-start">
                  <Mail className="size-4" /> {SITE.email}
                </ButtonLink>
              </div>

              <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-4 text-sm dark:border-zinc-800 dark:bg-zinc-950">
                <p className="font-medium">What to include</p>
                <ul className="mt-2 space-y-2 text-zinc-600 dark:text-zinc-400">
                  <li>Role + location/timezone</li>
                  <li>Team mission + data/ML stack</li>
                  <li>What “success” looks like in 90 days</li>
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.05}>
            <div className="rounded-3xl border border-zinc-200 bg-white/60 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/40">
              <p className="text-sm font-semibold">Message me</p>

              <form className="mt-4 grid gap-4" onSubmit={onSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1">
                    <span className="text-sm text-zinc-700 dark:text-zinc-300">Name</span>
                    <input
                      name="name"
                      required
                      className="h-11 rounded-xl border border-zinc-200 bg-white px-3 text-sm outline-none ring-[color:color-mix(in_oklab,var(--accent)_30%,transparent)] focus-visible:ring-2 dark:border-zinc-800 dark:bg-zinc-950"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="grid gap-1">
                    <span className="text-sm text-zinc-700 dark:text-zinc-300">Email</span>
                    <input
                      type="email"
                      name="email"
                      required
                      className="h-11 rounded-xl border border-zinc-200 bg-white px-3 text-sm outline-none ring-[color:color-mix(in_oklab,var(--accent)_30%,transparent)] focus-visible:ring-2 dark:border-zinc-800 dark:bg-zinc-950"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
                <label className="grid gap-1">
                  <span className="text-sm text-zinc-700 dark:text-zinc-300">Message</span>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    className="rounded-xl border border-zinc-200 bg-white p-3 text-sm outline-none ring-[color:color-mix(in_oklab,var(--accent)_30%,transparent)] focus-visible:ring-2 dark:border-zinc-800 dark:bg-zinc-950"
                    placeholder="Tell me about the role, team, and what you’re building…"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Button type="submit" disabled={state.status === "sending"}>
                    {state.status === "sending" ? "Sending…" : "Send message"} <Send className="size-4" />
                  </Button>

                  {state.message ? (
                    <p
                      className={
                        state.status === "sent"
                          ? "text-sm text-emerald-600 dark:text-emerald-400"
                          : "text-sm text-rose-600 dark:text-rose-400"
                      }
                    >
                      {state.message}
                    </p>
                  ) : null}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

