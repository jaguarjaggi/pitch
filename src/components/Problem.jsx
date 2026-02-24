import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Problem = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.25], [0, 1, 0]);
    const listOpacity = useTransform(scrollYProgress, [0.25, 0.4, 0.8], [0, 1, 0]);
    const finalOpacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

    const painPoints = [
        "Owned locally.",
        "Managed manually.",
        "Sold via phone calls.",
        "Controlled by agencies.",
        "Inventory gets blocked.",
        "Pricing lacks transparency.",
        "Small brands get limited access."
    ];

    return (
        <section ref={containerRef} className="h-[400vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[12vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        THE REAL <br /> PROBLEM.
                    </h2>
                    <p className="mt-6 text-base md:text-xl lg:text-2xl text-white/80 uppercase tracking-widest font-black italic px-4">
                        The outdoor market is fragmented.
                    </p>
                </motion.div>

                <motion.div style={{ opacity: listOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-4 md:gap-8 px-6">
                    <p className="text-sm md:text-lg font-black uppercase tracking-[0.3em] text-white/60 mb-2">Screens are:</p>
                    {painPoints.map((text, i) => (
                        <motion.h3
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * i }}
                            className="heading-bold text-lg md:text-3xl lg:text-4xl text-white/70 hover:text-white transition-colors"
                        >
                            {text}
                        </motion.h3>
                    ))}
                </motion.div>

                <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <p className="heading-bold text-[7vw] md:text-[5vw] lg:text-[4vw] leading-tight">
                        Outdoor is digital in hardware — <br />
                        but <span className="text-electric-blue text-glow-blue italic">manual in process.</span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
