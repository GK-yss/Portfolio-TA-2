"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, Phone, Factory, Download } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import Image from "next/image";

export default function HomeSection() {
  const [typedText, setTypedText] = useState("");
  const typedRef = useRef<HTMLSpanElement>(null);
  const { personal } = portfolioData;

  useEffect(() => {
    const subtitles = personal.subtitle;
    let currentIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const type = () => {
      const currentWord = subtitles[currentIndex];

      if (isDeleting) {
        setTypedText(currentWord.substring(0, charIndex - 1));
        charIndex--;
      } else {
        setTypedText(currentWord.substring(0, charIndex + 1));
        charIndex++;
      }

      if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(type, 2000);
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        currentIndex = (currentIndex + 1) % subtitles.length;
        setTimeout(type, 500);
      } else {
        setTimeout(type, isDeleting ? 50 : 100);
      }
    };

    const typingTimeout = setTimeout(type, 1000);
    return () => clearTimeout(typingTimeout);
  }, [personal.subtitle]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const imageVariants: Variants = {
    hidden: { x: 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 1, ease: "easeOut", delay: 0.5 },
    },
  };

  return (
    <section className="home" id="Home">
      <motion.div
        className="home-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="home-badge" variants={itemVariants}>
          <span className="badge-icon">✦</span>
          <span>{personal.title}</span>
        </motion.div>

        <motion.h1 variants={itemVariants}>
          {personal.nameEn.split(" ")[0]}
          <br />
          <span className="name-highlight">{personal.nameEn.split(" ")[1]}</span>
        </motion.h1>

        <motion.h4 variants={itemVariants}>
          <span className="typed-prefix">เชี่ยวชาญด้าน </span>
          <span ref={typedRef} className="text">
            {typedText}
          </span>
          <span className="cursor">|</span>
        </motion.h4>

        <motion.div className="home-sci" variants={itemVariants}>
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

        <motion.a
          href="/resume"
          target="_blank"
          className="btn-box liquid-btn"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Download size={18} />
          ดาวน์โหลด Resume
        </motion.a>
      </motion.div>

      <motion.div
        className="home-img"
        variants={imageVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="home-img-wrap">
          <Image src="/img/profile1.png" alt="Phiphatphong Woradee" className="profile-img" width={800} height={800} priority />
          <div className="img-glow"></div>
        </div>
      </motion.div>

      <motion.div
        className="scene-label"
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <div className="scene-label-icon">
          <Factory size={24} />
        </div>
        <div className="scene-label-text">
          <span className="scene-label-title" id="sceneLabelTitle">Loading Rack</span>
          <span className="scene-label-sub">เจ้าพนักงานปฏิบัติการ</span>
        </div>
      </motion.div>
    </section>
  );
}
