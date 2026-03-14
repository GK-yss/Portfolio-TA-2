"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import HomeSection from "@/components/HomeSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";
import SectionIndicator from "@/components/SectionIndicator";
import { portfolioData } from "@/data/portfolio";

const SplineBackground = dynamic(
  () => import("@/components/SplineBackground"),
  { ssr: false }
);

export default function Home() {
  const [activeSection, setActiveSection] = useState("Home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }

      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (section: string) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <SectionIndicator activeSection={activeSection} />
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      
      {/* Hero Section with its own background */}
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <SplineBackground
          sceneUrl={portfolioData.sketchfab.heroScene}
          title="3D Oil Terminal"
          priority={true}
        />
        <HomeSection />
      </div>

      <div style={{ position: 'relative', zIndex: 10, background: '#0a0e17' }}>
        <AboutSection />
      </div>

      {/* Skills Section with its own background */}
      <div className="scene-bg-skills" style={{ position: 'relative', overflow: 'hidden' }}>
        <SplineBackground
          sceneUrl={portfolioData.sketchfab.experienceScene}
          title="Storage Tank"
        />
        <SkillsSection />
      </div>

      <div style={{ position: 'relative', zIndex: 10, background: '#0a0e17' }}>
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </div>
    </>
  );
}
