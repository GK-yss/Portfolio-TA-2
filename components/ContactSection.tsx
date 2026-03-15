"use client";

import { portfolioData } from "@/data/portfolio";
import { Phone, Mail, MapPin, Flag, Shield, Car, MessageCircle, ArrowUp } from "lucide-react";
import { motion, Variants } from "framer-motion";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  flag: Flag,
  shield: Shield,
  car: Car,
  message: MessageCircle,
};

export default function ContactSection() {
  const { personal, personalInfo } = portfolioData;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="contacts" id="Contact">
      <div className="contact-text">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          ติดต่อ<span>ผม</span>
        </motion.h2>

        <center>
          <motion.h4
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            พร้อมรับโอกาสใหม่ๆ เสมอ
          </motion.h4>

          <motion.div
            className="contact-list"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.li variants={itemVariants}>
              <Phone size={18} />{personal.phone}
            </motion.li>
            <motion.li variants={itemVariants}>
              <Mail size={18} />{personal.email}
            </motion.li>
            <motion.li variants={itemVariants}>
              <MessageCircle size={18} />LINE ID: {personal.lineId}
            </motion.li>
            <motion.li variants={itemVariants}>
              <MapPin size={18} />{personal.location}
            </motion.li>
          </motion.div>

          <motion.div
            className="contact-icons"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
          >
            <motion.a href={`mailto:${personal.email}`} title="Email" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Mail size={20} />
            </motion.a>
            <motion.a href={`https://line.me/ti/p/~${personal.lineId}`} target="_blank" title="LINE" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <span className="line-icon">LINE</span>
            </motion.a>
            <motion.a href={`tel:${personal.phone}`} title="Phone" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Phone size={20} />
            </motion.a>
          </motion.div>
        </center>

        <motion.div
          className="personal-info"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="info-grid">
            {personalInfo.map((info, index) => {
              const Icon = iconMap[info.icon] || Flag;
              return (
                <motion.div key={index} className="info-item" variants={itemVariants}>
                  <Icon size={18} />
                  <span>{info.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <div className="last-text">
          <p>{personal.nameEn} &copy; 2025</p>
        </div>
      </div>

      <motion.a
        href="#Home"
        className="top"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ArrowUp size={24} />
      </motion.a>
    </section>
  );
}
