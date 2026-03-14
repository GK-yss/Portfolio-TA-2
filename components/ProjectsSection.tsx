"use client";

import { portfolioData } from "@/data/portfolio";
import { ExternalLink, Github, Code } from "lucide-react";
import { motion, Variants } from "framer-motion";

export default function ProjectsSection() {
  const { projects } = portfolioData as any;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const projectVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="Projects" className="projects-section">
      <motion.h1 
        className="subtitle"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        ผลงานและ<span>โปรเจกต์</span>
      </motion.h1>

      <motion.div 
        className="projects-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {projects.map((project: any, index: number) => (
          <motion.div 
            key={index} 
            className="project-card"
            variants={projectVariants}
            whileHover={{ y: -10 }}
          >
            <div className="project-img-container">
              <img src={project.image} alt={project.title} className="project-img" />
              <div className="project-overlay">
                <div className="project-links">
                  <a href={project.link} className="project-link-icon" title="View Project">
                    <ExternalLink size={20} />
                  </a>
                  <a href="#" className="project-link-icon" title="View Code">
                    <Code size={20} />
                  </a>
                </div>
              </div>
            </div>
            
            <div className="project-info">
              <span className="project-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              
              <div className="project-tags">
                {project.tags.map((tag: string, tagIndex: number) => (
                  <span key={tagIndex} className="project-tag">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
