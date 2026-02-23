import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Automation = () => {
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
                        <h2 className="heading-bold text-[8vw] md:text-[100px] leading-tight">
                            We are building <br /> <span className="text-white/20 italic">the next layer.</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 text-left max-w-5xl mx-auto">
                        <div className="space-y-12">
                            {[
                                'Weather-triggered ads',
                                'Traffic-based campaigns',
                                'Event-based switching',
                                'AI recommendations'
                            ].map((text, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 + i * 0.1 }}
                                    className="flex items-center gap-6 group"
                                >
                                    <div className="w-2 h-2 rounded-full bg-neon-green shadow-[0_0_10px_#39ff14]" />
                                    <span className="heading-bold text-3xl md:text-4xl text-white/40 group-hover:text-neon-green transition-colors">{text}</span>
                                </motion.div>
                            ))}
                        </div>

                        <div className="flex flex-col justify-center gap-10 border-l border-white/5 pl-16">
                            <span className="text-xl font-black uppercase tracking-[0.5em] text-white/20 italic">Protocol:</span>
                            <div className="space-y-6">
                                {['Connect.', 'Measure.', 'Automate.'].map((text, i) => (
                                    <motion.p
                                        key={i}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 1 + i * 0.2 }}
                                        className={`text-4xl md:text-5xl font-black uppercase tracking-tightest leading-none ${i === 2 ? 'text-neon-green text-glow-green' : 'text-white/40'}`}
                                    >
                                        {text}
                                    </motion.p>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
