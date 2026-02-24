import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const SmartTags = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
    const detectsOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 1, 0]);
    const exampleOpacity = useTransform(scrollYProgress, [0.7, 0.85, 1], [0, 1, 1]);

    const detects = [
        'New business openings',
        'Venue updates',
        'Category changes',
        'Demographic signals',
    ];

    return (
        <section ref={containerRef} className="h-[400vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[14vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        SMART TAGS.
                    </h2>
                    <p className="mt-6 text-base md:text-xl lg:text-2xl text-white/80 uppercase tracking-widest font-black italic px-4">
                        Our system refreshes every 24 hours.
                    </p>
                </motion.div>

                <motion.div style={{ opacity: detectsOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-12 px-6">
                    <p className="text-sm md:text-lg font-black uppercase tracking-[0.3em] text-white/60 italic">It detects:</p>
                    {detects.map((text, i) => (
                        <h3 key={i} className="heading-bold text-xl md:text-3xl lg:text-4xl text-white/70 hover:text-white transition-colors">
                            {text}
                        </h3>
                    ))}
                </motion.div>

                <motion.div style={{ opacity: exampleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-8 md:gap-12 px-6">
                    <div className="border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-12 space-y-4 max-w-3xl w-full">
                        <p className="text-sm md:text-lg font-black uppercase tracking-[0.3em] text-white/60 italic">Example:</p>
                        <p className="text-lg md:text-2xl lg:text-3xl font-black uppercase text-white leading-relaxed">
                            If a gym opens within 150m →
                        </p>
                        <p className="text-lg md:text-2xl lg:text-3xl font-black uppercase text-neon-green text-glow-green leading-relaxed">
                            Screen auto-tagged "Gym."
                        </p>
                    </div>
                    <div className="flex flex-col md:flex-row gap-3 md:gap-12">
                        <span className="text-base md:text-xl font-black uppercase tracking-tight text-white/70 italic">No manual entry.</span>
                        <span className="text-base md:text-xl font-black uppercase tracking-tight text-white italic">Fully automated.</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
