import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { SkillsSection } from "@/components/sections/skills";
import { ProjectsSection } from "@/components/sections/projects";
import { ExperienceSection } from "@/components/sections/experience";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { ResumeSection } from "@/components/sections/resume";
import { BlogSection } from "@/components/sections/blog";
import { ContactSection } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { SECTION_IDS } from "@/data/portfolio";

export default function HomePage() {
  return (
    <main id={SECTION_IDS.top} className="relative">
      <div className="page-shell">
        <Navbar />

        {/* subtle background */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-[-120px] -z-10 mx-auto h-[520px] max-w-6xl rounded-full bg-gradient-to-b from-indigo-200/50 via-cyan-200/30 to-transparent blur-3xl dark:from-indigo-500/15 dark:via-cyan-400/10"
        />

        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <TestimonialsSection />
        <ResumeSection />
        <BlogSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}

