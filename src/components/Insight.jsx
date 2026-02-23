import React from 'react';
import { motion } from 'framer-motion';

export const Insight = () => {
    return (
        <section className="min-h-screen bg-black flex flex-col items-center justify-center px-6 relative overflow-hidden">
            <div className="max-w-7xl w-full relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="text-center"
                >
                    <h2 className="heading-bold text-[8vw] md:text-[120px] leading-none mb-24">
                        If screens are <br /> <span className="text-white/20">digital…</span> <br />
                        why can't they <br /> work like <span className="text-electric-blue text-glow-blue italic">digital ads?</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
                    {['Discover', 'Select', 'Launch', 'Measure'].map((word, i) => (
                        <motion.div
                            key={word}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.15 + 0.5, duration: 1 }}
                            className="group relative"
                        >
                            <div className="aspect-[4/3] glass rounded-[24px] flex items-center justify-center overflow-hidden hover:bg-electric-blue/5 hover:border-electric-blue/50 transition-all duration-700">
                                <span className="text-xl md:text-3xl font-black uppercase tracking-tightest group-hover:scale-110 transition-transform duration-700">
                                    {word}
                                </span>
                                <div className="absolute top-2 right-4 text-[8px] font-bold tracking-[0.4em] text-white/20 uppercase">
                                    {`0${i + 1}`}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Dynamic background text */}
            <motion.div
                style={{ rotate: -90 }}
                className="absolute top-1/2 left-0 -translate-y-1/2 -z-10 opacity-[0.03] text-[20vw] font-black uppercase whitespace-nowrap pointer-events-none"
            >
                EVOLUTION
            </motion.div>
        </section>
    );
};
