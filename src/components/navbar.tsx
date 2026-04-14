"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SECTION_IDS, SITE } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { Button, ButtonLink } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV = [
  { label: "About", href: `#${SECTION_IDS.about}` },
  { label: "Skills", href: `#${SECTION_IDS.skills}` },
  { label: "Projects", href: `#${SECTION_IDS.projects}` },
  { label: "Experience", href: `#${SECTION_IDS.experience}` },
  { label: "Resume", href: `#${SECTION_IDS.resume}` },
  { label: "Contact", href: `#${SECTION_IDS.contact}` }
] as const;

export function Navbar() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <div className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/85 backdrop-blur dark:border-zinc-800/70 dark:bg-zinc-950/75">
        <div className="container flex h-16 items-center justify-between">
          <Link href={`#${SECTION_IDS.top}`} className="flex items-center gap-2 text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            <span className="inline-flex size-8 items-center justify-center rounded-xl bg-zinc-950 text-sm font-semibold text-white dark:bg-white dark:text-zinc-950">
              AP
            </span>
            <span className="hidden sm:inline">{SITE.name}</span>
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {NAV.map((item) => (
              <ButtonLink
                key={item.href}
                href={item.href}
                variant="ghost"
                size="sm"
                className="text-sm text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
              >
                {item.label}
              </ButtonLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <ButtonLink
              href={SITE.links.resume}
              variant="secondary"
              size="sm"
              className="hidden sm:inline-flex"
              external
            >
              Resume
            </ButtonLink>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="md:hidden"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <Menu className="size-5" />
            </Button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className={cn(
                "absolute right-0 top-0 h-full w-[86%] max-w-sm border-l border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"
              )}
              initial={{ x: 24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 24, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">Menu</p>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                >
                  <X className="size-5" />
                </Button>
              </div>

              <div className="mt-4 grid gap-1">
                {NAV.map((item) => (
                  <ButtonLink
                    key={item.href}
                    href={item.href}
                    variant="ghost"
                    size="lg"
                    className="justify-start"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </ButtonLink>
                ))}
              </div>

              <div className="mt-6">
                <ButtonLink href={SITE.links.resume} variant="secondary" size="lg" external>
                  Download Resume
                </ButtonLink>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

