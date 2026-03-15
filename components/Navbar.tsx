"use client";

import { useState, useEffect } from "react";
import { Fuel, Menu, X } from "lucide-react";
import { motion } from "framer-motion";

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
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              className={`relative pill-btn ${activeSection === item.id ? "active" : ""}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {activeSection === item.id && (
                <motion.div
                  layoutId="activePillIndicator"
                  className="absolute inset-0 bg-[#f59e0b]/20 rounded-[10px]"
                  style={{ zIndex: -1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {item.label}
            </motion.a>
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
