import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Problem = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0.1, 0.3, 0.7, 0.9], [0, 1, 1, 0]);

    return (
        <section ref={containerRef} className="h-[200vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-8 text-center overflow-hidden">
                <motion.div
                    style={{ opacity }}
                    className="max-w-7xl mx-auto space-y-16"
                >
                    <h2 className="heading-bold text-[8vw] md:text-[100px] leading-[0.85] text-white">
                        Digital screens. <br />
                        <span className="text-white/20 italic">Manual process.</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-8 max-w-5xl mx-auto text-left py-16 border-y border-white/5">
                        {[
                            "The market is fragmented.",
                            "Owned locally. Sold manually.",
                            "Inventory sold via phone calls.",
                            "Agencies block bulk space.",
                            "Pricing remains unclear.",
                            "Small brands lack access."
                        ].map((line, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 * i }}
                                className="flex items-center gap-6"
                            >
                                <div className="w-2 h-2 rounded-full bg-electric-blue shadow-[0_0_10px_#0070f3]" />
                                <p className="text-2xl md:text-3xl font-black uppercase tracking-tightest text-white/40">
                                    {line}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    <p className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter leading-tight">
                        Outdoor is <span className="text-white/20">digital in hardware</span> <br />
                        but not <span className="text-white text-glow-blue">digital in process.</span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
