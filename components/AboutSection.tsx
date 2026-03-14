"use client";

import { portfolioData } from "@/data/portfolio";
import { Award } from "lucide-react";
import { motion, Variants } from "framer-motion";

export default function AboutSection() {
  const { about } = portfolioData;

  const fadeInScale: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const slideInLeft: Variants = {
    hidden: { x: -50, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const slideInRight: Variants = {
    hidden: { x: 50, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut", delay: 0.2 }
    }
  };

  return (
    <section id="About">
      <div className="about">
        <div className="custom-shape-divider-top">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M600,112.77C268.63,112.77,0,65.52,0,7.23V120H1200V7.23C1200,65.52,931.37,112.77,600,112.77Z" className="shape-fill" />
          </svg>
        </div>

        <motion.div 
          className="about-img"
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="about-img-wrap">
            <div className="person-backdrop-about"></div>
            <img src="/img/avathar.png" alt="Phiphatphong Woradee Avatar" className="about-avatar" />
          </div>
        </motion.div>

        <motion.div 
          className="about-text"
          variants={slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2>
            เกี่ยวกับ<span>ผม</span>
          </h2>
          <p>{about.description}</p>

          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number">{about.stats.yearsExp}</span>
              <span className="stat-label">ปีประสบการณ์</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{about.stats.certificates}</span>
              <span className="stat-label">ใบรับรอง</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{about.stats.expertise}</span>
              <span className="stat-label">ด้านความเชี่ยวชาญ</span>
            </div>
          </div>
        </motion.div>

        <div className="custom-shape-divider-bottom">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M600,112.77C268.63,112.77,0,65.52,0,7.23V120H1200V7.23C1200,65.52,931.37,112.77,600,112.77Z" className="shape-fill" />
          </svg>
        </div>
      </div>
    </section>
  );
}
