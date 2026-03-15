"use client";

import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Fuel, Droplet, Clock } from "lucide-react";
import { useState, useEffect } from "react";

const PRICES = [
    { label: "WTI Crude", price: "78.45", change: "+1.2%", color: "text-amber-500" },
    { label: "Brent Crude", price: "82.12", change: "+0.8%", color: "text-amber-400" },
    { label: "Diesel Grade", price: "32.10", change: "-0.2%", color: "text-blue-400" },
];

export default function OilPriceWidget() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % PRICES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <motion.div
            className="fixed bottom-6 right-6 z-[1000] hidden md:block"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
        >
            <div className="bg-[#0a0e17]/90 backdrop-blur-xl border border-amber-500/30 px-6 py-3 rounded-full shadow-[0_0_30px_rgba(245,158,11,0.2)] flex items-center gap-8">
                <div className="flex items-center gap-3 border-r border-white/10 pr-6">
                    <Clock size={16} className="text-amber-500 animate-pulse" />
                    <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">Live Market</span>
                </div>

                <div className="flex items-center gap-6 overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="flex items-center gap-4 min-w-[220px]"
                        >
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{PRICES[index].label}</span>
                            <span className="text-xl font-['Orbitron'] font-bold text-white leading-none">
                                ${PRICES[index].price}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md bg-black/40 ${PRICES[index].change.includes('+') ? 'text-green-400' : 'text-red-400'}`}>
                                {PRICES[index].change}
                            </span>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="flex items-center gap-3 border-l border-white/10 pl-6">
                    <div className="flex flex-col items-end">
                        <span className="text-[9px] text-gray-500 uppercase leading-none mb-1">Status</span>
                        <span className="text-[11px] text-green-400 flex items-center gap-1.5 font-bold leading-none">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_5px_rgba(74,222,128,0.5)]" />
                            OPERATIONAL
                        </span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
