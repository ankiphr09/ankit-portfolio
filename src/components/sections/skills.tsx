"use client";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { SECTION_IDS, SKILLS } from "@/data/portfolio";

const PROFICIENCY: Record<string, number> = {
  Python: 92,
  SQL: 90,
  Java: 80,
  Bash: 70,
  "ETL Pipelines": 92,
  Airflow: 88,
  Spark: 90,
  Kafka: 84,
  "Data Modeling": 86,
  "Data Lakes": 84,
  "AWS (Lambda, S3, EMR, Glue)": 88,
  GCP: 62,
  "Azure ML Studio": 60,
  Pandas: 78,
  NumPy: 72,
  "ML basics": 70,
  "ML pipelines": 66,
  "LLM/RAG fundamentals": 62,
  Git: 86,
  Docker: 78,
  Kubernetes: 64,
  "CI/CD (Jenkins, GitHub Actions)": 80,
  Linux: 78,
  FastAPI: 70
};

export function SkillsSection() {
  return (
    <section
      id={SECTION_IDS.skills}
      className="scroll-mt-20 border-t border-zinc-200/60 py-14 dark:border-zinc-800/60"
    >
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="A pragmatic toolbox for data platforms and AI systems."
          description="Strong foundations in distributed data engineering, with growing depth in ML/AI engineering."
        />

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 lg:grid-cols-2">
          {SKILLS.map((group, idx) => (
            <Reveal key={group.category} delay={idx * 0.03}>
              <div className="rounded-3xl border border-zinc-200 bg-white/60 p-6 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950/40">
                <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                  <div className="inline-flex size-10 items-center justify-center rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
                    <group.icon className="size-5 text-zinc-700 dark:text-zinc-300" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{group.category}</p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      Skills I use to ship reliable systems.
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {group.items.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>

                <div className="mx-auto mt-6 grid max-w-sm gap-3">
                  {group.items.slice(0, 4).map((item) => {
                    const pct = PROFICIENCY[item] ?? 60;
                    return (
                      <div key={item}>
                        <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
                          <span>{item}</span>
                          <span>{pct}%</span>
                        </div>
                        <div className="mt-1 h-2 rounded-full bg-zinc-100 dark:bg-zinc-900">
                          <div
                            className="h-2 rounded-full bg-zinc-950 dark:bg-white"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

