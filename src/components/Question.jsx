import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Question = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.25], [0, 1, 0]);
    const brandsOpacity = useTransform(scrollYProgress, [0.25, 0.4, 0.75], [0, 1, 0]);
    const finalOpacity = useTransform(scrollYProgress, [0.75, 0.95], [0, 1]);

    const steps = [
        'Discover screens',
        'See availability',
        'Select clusters',
        'Upload creatives',
        'Launch instantly'
    ];

    return (
        <section ref={containerRef} className="h-[400vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <p className="text-base md:text-xl lg:text-2xl text-white/80 uppercase tracking-widest font-black italic mb-8 md:mb-10">
                        If these are digital screens…
                    </p>
                    <h2 className="heading-bold text-[8vw] md:text-[7vw] lg:text-[5vw] leading-tight">
                        Why can't they work <br /> <span className="text-white/60 italic">like digital ads?</span>
                    </h2>
                </motion.div>

                <motion.div style={{ opacity: brandsOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-10 px-6">
                    <p className="text-sm md:text-lg font-black uppercase tracking-[0.3em] text-white/60 mb-2">Why can't brands:</p>
                    {steps.map((text, i) => (
                        <h3 key={i} className="heading-bold text-xl md:text-4xl lg:text-5xl text-white/70 hover:text-white transition-colors">
                            {text}
                        </h3>
                    ))}
                </motion.div>

                <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6">
                    <h2 className="heading-bold text-[14vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        THE GAP.
                    </h2>
                    <p className="text-xl md:text-4xl font-black uppercase text-electric-blue text-glow-blue italic">
                        That's what we solve.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
