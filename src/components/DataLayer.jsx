import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const DataLayer = () => {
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
                    className="max-w-7xl mx-auto space-y-24 w-full"
                >
                    <div className="space-y-6">
                        <h2 className="heading-bold text-[8vw] md:text-[110px] leading-[0.8] mb-4">Once connected,</h2>
                        <h2 className="heading-bold text-[8vw] md:text-[110px] leading-[0.8] text-electric-blue text-glow-blue italic">everything changes.</h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-y border-white/5">
                        {[
                            { label: 'Footfall', value: 'Real-time' },
                            { label: 'Dwell Time', value: 'Verified' },
                            { label: 'Attention', value: 'Patterns' },
                            { label: 'Movement', value: 'Sync' }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                className="flex flex-col items-center gap-4"
                            >
                                <span className="heading-bold text-3xl md:text-4xl text-white">{item.value}</span>
                                <span className="text-xs font-black uppercase tracking-[0.4em] text-white/30">{item.label}</span>
                            </motion.div>
                        ))}
                    </div>

                    <p className="text-3xl md:text-5xl text-white font-black uppercase italic tracking-tighter leading-tight">
                        Outdoor becomes measurable. <br />
                        <span className="text-white/20">Not guesswork.</span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
