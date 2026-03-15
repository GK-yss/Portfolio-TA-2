"use client";

import { portfolioData } from "@/data/portfolio";
import { Wrench, Fuel, Bot, Zap, CircuitBoard, Cog, HelpCircle, Package, Shield, Truck, Brain, Layout, Video, Database } from "lucide-react";
import { motion, Variants } from "framer-motion";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  wrench: Wrench,
  fuel: Fuel,
  bot: Bot,
  zap: Zap,
  circuitBoard: CircuitBoard,
  cog: Cog,
  helpCircle: HelpCircle,
  package: Package,
  shield: Shield,
  truck: Truck,
  brain: Brain,
  layout: Layout,
  video: Video,
  database: Database,
};

export default function SkillsSection() {
  const { skills } = portfolioData;

  const categoryVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const skillItemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 }
    }
  };

  return (
    <section id="Skills">
      <motion.h1
        className="subtitle"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        ทักษะและ<span>ความเชี่ยวชาญ</span>
      </motion.h1>

      {skills.map((category, catIndex) => {
        const Icon = iconMap[category.icon] || Wrench;

        return (
          <motion.div
            key={catIndex}
            className="skill-category"
            variants={categoryVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <div className="skill-category-header">
              <Icon size={24} />
              <h3>{category.category}</h3>
            </div>

            <div className="skills-container">
              {category.skills.map((skill, skillIndex) => (
                <motion.div
                  key={skillIndex}
                  className="skill-box glow-card"
                  variants={skillItemVariants}
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: "rgba(245, 158, 11, 0.15)",
                    boxShadow: "0 0 20px rgba(245, 158, 11, 0.2)"
                  }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
                    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
                  }}
                >
                  <Icon size={24} className="skill-icon" />
                  <div>
                    <p className="skill-name">{skill.name}</p>
                    <p className="skill-desc">{skill.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );
      })}
    </section>
  );
}
