import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Moat = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
    const pillarsOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.8], [0, 1, 0]);
    const finalOpacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

    const pillars = [
        { name: 'Supply Density', desc: '3,100+ screens across growing clusters.' },
        { name: 'Control Integration', desc: 'Device + App embedded in operations.' },
        { name: 'Compounding Data', desc: 'Dwell time, footfall, campaign history.' },
        { name: 'Smart Automation', desc: 'Self-updating tags + proactive demand.' },
        { name: 'Network Effects', desc: 'More screens → More brands → Better AI.' },
    ];

    return (
        <section ref={containerRef} className="h-[400vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[14vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        THE MOAT.
                    </h2>
                    <p className="mt-6 text-base md:text-xl lg:text-2xl text-white/80 uppercase tracking-widest font-black italic px-4 max-w-2xl">
                        We are not just a marketplace. We are infrastructure.
                    </p>
                </motion.div>

                <motion.div style={{ opacity: pillarsOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-4 md:gap-8 px-6 w-full">
                    {pillars.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + i * 0.1 }}
                            className="flex flex-col md:flex-row items-start md:items-baseline gap-1 md:gap-6 w-full max-w-4xl text-left"
                        >
                            <span className="heading-bold text-lg md:text-3xl text-white shrink-0">{p.name}</span>
                            <span className="text-xs md:text-lg font-black uppercase tracking-wide text-white/60 italic">{p.desc}</span>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6">
                    <h2 className="heading-bold text-[6vw] md:text-[5vw] lg:text-[4vw] leading-tight text-white/60">
                        Replacing Pixelspot means
                    </h2>
                    <h2 className="heading-bold text-[6vw] md:text-[5vw] lg:text-[4vw] leading-tight text-electric-blue text-glow-blue italic">
                        replacing the system.
                    </h2>
                </motion.div>
            </div>
        </section>
    );
};
