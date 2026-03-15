"use client";

import { portfolioData } from "@/data/portfolio";
import { MapPin, Calendar, Target, ShieldCheck, Wrench, Box, Bot, GraduationCap, Flame, Heart, Truck as TruckIcon } from "lucide-react";
import { motion, Variants } from "framer-motion";

export default function ExperienceSection() {
  const { experience, education, certificates } = portfolioData;

  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="Experience" className="prj">
      <div className="featured-projects-box">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          ประสบการณ์<span>ทำงาน</span>
        </motion.h2>

        <motion.div
          className="exp-position"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="exp-position-header">
            <h3 className="exp-title">{experience.position.title}</h3>
            <p className="exp-company">
              <MapPin size={16} /> {experience.position.company}
            </p>
            <p className="exp-date">
              <Calendar size={16} /> {experience.position.period}
            </p>
          </div>
        </motion.div>

        <div className="separator" />

        {experience.responsibilities.map((resp, index) => (
          <motion.div
            key={index}
            className={`project ${index % 2 === 0 ? "project1" : "project2"}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
          >
            <div className="project-details-box">
              <div className="project-main-info">
                <span>
                  {index === 0 && <Target size={16} />}
                  {index === 1 && <ShieldCheck size={16} />}
                  {index === 2 && <Wrench size={16} />}
                  {index === 3 && <Box size={16} />}
                  {index === 4 && <Bot size={16} />}
                  หน้าที่หลัก #{index + 1}
                </span>
                <h3>{resp.title}</h3>
                <p>{resp.desc}</p>
              </div>
              <div className="project-tools">
                <p>{resp.tools}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="edu-cert-section">
        <motion.div
          className="edu-card"
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(245, 158, 11, 0.2)" }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="edu-card-icon">
            <GraduationCap size={32} />
          </div>
          <h3>การศึกษา</h3>
          <h4>{education.degree}</h4>
          <p>{education.school}</p>
          <span className="edu-year">สำเร็จการศึกษา {education.year} | GPA: {education.gpa}</span>
        </motion.div>

        <div className="cert-cards">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              className="cert-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02, boxShadow: "0 10px 30px rgba(245, 158, 11, 0.2)" }}
              whileTap={{ scale: 0.98 }}
            >
              {index === 0 && <Flame size={24} />}
              {index === 1 && <Heart size={24} />}
              {index === 2 && <TruckIcon size={24} />}
              <div>
                <h4>{cert.title}</h4>
                <p>{cert.org}</p>
                <span>{cert.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
