import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Automation = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
    const triggersOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.8], [0, 1, 0]);
    const finalOpacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

    const triggers = [
        'Weather-triggered ads',
        'Traffic-based switching',
        'Event-based campaigns',
        'Time-based automation',
    ];

    return (
        <section ref={containerRef} className="h-[400vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[12vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        CONDITIONAL <br /> ADS.
                    </h2>
                    <p className="mt-6 text-base md:text-xl lg:text-2xl text-white/80 uppercase tracking-widest font-black italic px-4">
                        With live data, ads become dynamic.
                    </p>
                </motion.div>

                <motion.div style={{ opacity: triggersOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-8 md:gap-14 px-6">
                    {triggers.map((text, i) => (
                        <h3 key={i} className="heading-bold text-xl md:text-4xl lg:text-5xl text-white/70 hover:text-white transition-colors">
                            {text}
                        </h3>
                    ))}
                </motion.div>

                <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-6">
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight">
                        Ads respond to <br /> the <span className="text-neon-green text-glow-green italic">real world.</span>
                    </h2>
                    <p className="text-lg md:text-3xl font-black uppercase italic tracking-wide text-white/70">
                        Programmatically.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
