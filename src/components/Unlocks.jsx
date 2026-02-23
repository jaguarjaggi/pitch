import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Unlocks = () => {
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
                            When the toggle is <span className="text-neon-green text-glow-green italic italic">On:</span>
                        </h2>
                        <p className="text-3xl md:text-5xl font-black uppercase tracking-widest text-white/20 italic">Outdoor ads become simple.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-0 border border-white/5 rounded-[40px] overflow-hidden">
                        {[
                            { num: '01', title: 'Filter' },
                            { num: '02', title: 'Select' },
                            { num: '03', title: 'Verify' },
                            { num: '04', title: 'Upload' },
                            { num: '05', title: 'Live' }
                        ].map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                className={`p-12 md:p-16 flex flex-col items-center gap-6 group hover:bg-white/5 transition-colors ${i !== 4 ? 'md:border-r border-white/5' : ''}`}
                            >
                                <span className="text-xs font-black tracking-[0.4em] text-white/20 group-hover:text-electric-blue transition-colors">{step.num}</span>
                                <span className="heading-bold text-4xl md:text-5xl">{step.title}</span>
                            </motion.div>
                        ))}
                    </div>

                    <div className="space-y-8">
                        <h3 className="heading-bold text-4xl md:text-6xl text-white">Campaign goes live.</h3>
                        <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-16">
                            {['No calls.', 'No negotiation.', 'No delays.'].map((text, i) => (
                                <span key={i} className="text-2xl md:text-3xl font-black uppercase tracking-tightest text-white/20 italic">{text}</span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
