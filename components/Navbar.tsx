"use client";

import { useState, useEffect } from "react";
import { Fuel, Menu, X } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const navItems = [
  { id: "Home", label: "หน้าแรก" },
  { id: "About", label: "เกี่ยวกับ" },
  { id: "Skills", label: "ทักษะ" },
  { id: "Projects", label: "ผลงาน" },
  { id: "Experience", label: "ประสบการณ์" },
  { id: "Contact", label: "ติดต่อ" },
];

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? "scrolled" : ""}`} id="header">
      <a href="#Home" className="logo">
        <Fuel className="logo-icon" />
        Portfolio
      </a>

      <button
        className="menu-toggle"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X /> : <Menu />}
      </button>

      {/* Desktop: Animated pill nav with SVG stroke effect */}
      <nav className="pill-nav">
        <div className="pill-container" suppressHydrationWarning>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`pill-btn ${activeSection === item.id ? "active" : ""}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
          <svg
            className="pill-outline"
            viewBox="0 0 502 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <rect
              className="pill-rect"
              x="1"
              y="1"
              width="500"
              height="48"
              rx="24"
              strokeWidth="2"
              pathLength="100"
            />
          </svg>
        </div>
      </nav>

      {/* Mobile: Dropdown nav */}
      <nav className={`navbar-mobile ${isMobileMenuOpen ? "active" : ""}`}>
        {navItems.map((item, index) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={activeSection === item.id ? "active" : ""}
            style={{ animationDelay: `${index * 0.1}s` }}
            onClick={() => {
              onNavigate(item.id);
              setIsMobileMenuOpen(false);
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
