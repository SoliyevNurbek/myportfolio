import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { EducationSection } from "@/components/sections/education-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ProofSection } from "@/components/sections/proof-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ThinkingSection } from "@/components/sections/thinking-section";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/2 h-[600px] w-[800px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.06),transparent_60%)] blur-3xl" />
      </div>

      <Navbar />

      <main>
        <HeroSection />
        <div className="container"><div className="divider" /></div>
        <AboutSection />
        <div className="container"><div className="divider" /></div>
        <ThinkingSection />
        <div className="container"><div className="divider" /></div>
        <ProofSection />
        <div className="container"><div className="divider" /></div>
        <ProjectsSection />
        <div className="container"><div className="divider" /></div>
        <EducationSection />
        <div className="container"><div className="divider" /></div>
        <SkillsSection />
        <div className="container"><div className="divider" /></div>
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
