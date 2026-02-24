import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Global = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
    const contentOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.8], [0, 1, 0]);
    const finalOpacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

    const protocol = ['Connect.', 'Measure.', 'Automate.', 'Optimize.'];

    return (
        <section ref={containerRef} className="h-[400vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[11vw] md:text-[9vw] lg:text-[7vw] leading-none">
                        GLOBAL <br /> OPPORTUNITY.
                    </h2>
                    <p className="mt-6 text-sm md:text-xl lg:text-2xl text-white/80 uppercase tracking-widest font-black italic px-4 max-w-xl">
                        Screens are going digital worldwide. The fragmentation exists everywhere.
                    </p>
                </motion.div>

                <motion.div style={{ opacity: contentOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-10 px-6">
                    <p className="text-sm md:text-lg font-black uppercase tracking-[0.3em] text-white/60 italic mb-2">The same model applies globally:</p>
                    {protocol.map((text, i) => (
                        <h3 key={i} className={`heading-bold text-2xl md:text-5xl lg:text-6xl ${i === 3 ? 'text-neon-green text-glow-green' : 'text-white/70'} uppercase tracking-tighter`}>
                            {text}
                        </h3>
                    ))}
                </motion.div>

                <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6">
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight">
                        India is <span className="text-white/60 italic">the start.</span>
                    </h2>
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight text-electric-blue text-glow-blue italic">
                        The protocol is global.
                    </h2>
                </motion.div>
            </div>
        </section>
    );
};
