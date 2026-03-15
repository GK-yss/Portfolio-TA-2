"use client";

import { useRef } from "react";
import { portfolioData } from "@/data/portfolio";
import { motion } from "framer-motion";
import { Download, ArrowLeft, Fuel, Wrench, Bot, MapPin, Phone, Mail, GraduationCap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import html2pdf from "html2pdf.js";

export default function ResumePage() {
    const resumeRef = useRef<HTMLDivElement>(null);
    const { personal, about, skills, experience, education, certificates } = portfolioData;

    const handleDownloadPDF = () => {
        const element = resumeRef.current;
        if (!element) return;

        const opt = {
            margin: [10, 10, 10, 10] as [number, number, number, number], // top, left, bottom, right in mm
            filename: 'PHIPHATPHONG_WORADEE_Resume.pdf',
            image: { type: 'jpeg' as const, quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, letterRendering: true },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const }
        };

        html2pdf().set(opt).from(element).save();
    };

    return (
        <div className="min-h-screen bg-[#0a0e17] text-gray-200 py-12 px-4 sm:px-6 lg:px-8 font-['Prompt']">
            <div className="max-w-4xl mx-auto mb-8 flex justify-between items-center">
                <Link href="/">
                    <motion.button
                        className="flex items-center gap-2 text-gray-400 hover:text-amber-500 transition-colors"
                        whileHover={{ x: -5 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <ArrowLeft size={20} /> กลับหน้าหลัก
                    </motion.button>
                </Link>

                <motion.button
                    onClick={handleDownloadPDF}
                    className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-[#0a0e17] px-6 py-2.5 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Download size={18} /> ดาวน์โหลด PDF
                </motion.button>
            </div>

            {/* Resume Document Wrapper (A4 Proportions & Styling for PDF) */}
            <div className="max-w-4xl mx-auto bg-white text-gray-800 shadow-2xl overflow-hidden rounded-md" >
                <div ref={resumeRef} className="p-10 sm:p-14 bg-white" style={{ minHeight: '297mm', position: 'relative' }}>

                    {/* Header Area */}
                    <div className="flex flex-col md:flex-row justify-between items-center border-b-2 border-amber-500 pb-8 mb-10 gap-8">
                        <div className="flex flex-col md:flex-row items-center gap-8">
                            <div className="relative w-32 h-32 rounded-2xl overflow-hidden border-2 border-amber-500 shadow-lg">
                                <Image
                                    src="/img/profile1.png"
                                    alt="Profile"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="text-center md:text-left">
                                <h1 className="text-4xl font-['Orbitron'] font-bold text-gray-900 tracking-wider mb-2">
                                    {personal.nameEn}
                                </h1>
                                <h2 className="text-xl text-amber-600 font-semibold mb-2">{personal.name}</h2>
                                <h3 className="text-lg text-gray-600 tracking-widest uppercase font-medium">{personal.title}</h3>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 text-sm text-gray-600 font-medium">
                            <div className="flex items-center gap-2 justify-end">
                                <span>{personal.email}</span> <Mail size={16} className="text-amber-500" />
                            </div>
                            <div className="flex items-center gap-2 justify-end">
                                <span>{personal.phone}</span> <Phone size={16} className="text-amber-500" />
                            </div>
                            <div className="flex items-center gap-2 justify-end">
                                <span>{personal.location}</span> <MapPin size={16} className="text-amber-500" />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {/* Left Column (Main Content) */}
                        <div className="md:col-span-2 space-y-8">

                            {/* Profile/Summary */}
                            <section>
                                <h4 className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4 uppercase tracking-wider">
                                    <span className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600"><Bot size={18} /></span>
                                    ข้อมูลเบื้องต้น
                                </h4>
                                <p className="text-gray-700 leading-relaxed text-[15px] text-justify">
                                    {about.description}
                                </p>
                            </section>

                            {/* Experience */}
                            <section className="pt-4">
                                <h4 className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-6 uppercase tracking-wider">
                                    <span className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600"><Fuel size={18} /></span>
                                    ประสบการณ์ทำงาน
                                </h4>

                                <div className="relative pl-8 border-l-2 border-amber-200">
                                    <div className="absolute w-4 h-4 bg-amber-500 rounded-full -left-[9px] top-1.5 border-4 border-white shadow-sm"></div>
                                    <h5 className="font-bold text-gray-900 text-xl mb-1">{experience.position.title}</h5>
                                    <div className="flex justify-between items-center text-[15px] text-amber-600 mb-6 font-semibold">
                                        <span>{experience.position.company}</span>
                                        <span>{experience.position.period}</span>
                                    </div>

                                    <ul className="space-y-4">
                                        {experience.responsibilities.map((resp, i) => (
                                            <li key={i} className="text-[14px] text-gray-700 leading-relaxed">
                                                <span className="font-bold text-gray-900 block mb-1">{resp.title}</span>
                                                {resp.desc}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </section>
                        </div>

                        {/* Right Column (Sidebar Content) */}
                        <div className="space-y-8">

                            {/* Skills */}
                            <section>
                                <h4 className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4 uppercase tracking-wider">
                                    <span className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600"><Wrench size={18} /></span>
                                    ทักษะความสามารถ
                                </h4>

                                <div className="space-y-5">
                                    {skills.map((category, i) => (
                                        <div key={i}>
                                            <h5 className="font-semibold text-amber-600 text-sm mb-2">{category.category}</h5>
                                            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                                                {category.skills.map((skill, j) => (
                                                    <li key={j}>{skill.name}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Education */}
                            <section>
                                <h4 className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4 uppercase tracking-wider">
                                    <span className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600"><GraduationCap size={18} /></span>
                                    การศึกษา
                                </h4>
                                <div>
                                    <h5 className="font-bold text-gray-900">{education.degree}</h5>
                                    <p className="text-sm text-gray-600">{education.school} ({education.year})</p>
                                    <p className="text-sm font-medium text-amber-600 mt-1">GPA: {education.gpa}</p>
                                </div>
                            </section>

                            {/* Certificates */}
                            <section>
                                <h4 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wider border-b pb-2">
                                    ประกาศนียบัตร
                                </h4>
                                <ul className="space-y-3">
                                    {certificates.map((cert, i) => (
                                        <li key={i} className="text-sm">
                                            <span className="font-semibold text-gray-900 block">{cert.title}</span>
                                            <span className="text-gray-500 block">{cert.org}</span>
                                            <span className="text-amber-600 text-xs">{cert.date}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>

                        </div>
                    </div>

                    {/* Footer PDF Generation Info */}
                    <div className="absolute bottom-6 left-0 right-0 text-center text-xs text-gray-400">
                        Generated from Digital Portfolio • {new Date().getFullYear()}
                    </div>
                </div>
            </div>
        </div>
    );
}
