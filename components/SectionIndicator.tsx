"use client";

import { useEffect, useState } from "react";

interface SectionIndicatorProps {
  activeSection: string;
}

const sections = ["Home", "About", "Skills", "Experience", "Contact"];

export default function SectionIndicator({ activeSection: initialSection }: SectionIndicatorProps) {
  const [activeSection, setActiveSection] = useState(initialSection);

  useEffect(() => {
    setActiveSection(initialSection);
  }, [initialSection]);

  return (
    <div className="section-indicator" id="sectionIndicator" suppressHydrationWarning>
      {sections.map((section) => (
        <div
          key={section}
          className={`indicator-dot${activeSection === section ? " active" : ""}`}
          data-section={section}
          suppressHydrationWarning
        />
      ))}
    </div>
  );
}
