"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function PipelineScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <div className="fixed top-0 left-0 right-0 h-2 z-[1000] pointer-events-none flex items-center">
            {/* The Pipeline Container */}
            <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm border-b border-gray-800" />

            {/* The "Oil" flowing in the pipe */}
            <motion.div
                className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600 origin-left relative"
                style={{ scaleX, width: '100%' }}
            >
                {/* Glowing Tip */}
                <div className="absolute right-0 top-0 bottom-0 w-4 bg-amber-200 blur-sm animate-pulse" />
            </motion.div>

            {/* Decorative Rivets/Bolts for Pipeline look */}
            <div className="absolute inset-x-0 h-full flex justify-between px-4 pointer-events-none opacity-50">
                {[...Array(20)].map((_, i) => (
                    <div key={i} className="w-1 h-full bg-gray-800/50" />
                ))}
            </div>
        </div>
    );
}
