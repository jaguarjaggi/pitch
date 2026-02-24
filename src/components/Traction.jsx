import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Traction = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
    const statsOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.8], [0, 1, 0]);
    const finalOpacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

    return (
        <section ref={containerRef} className="h-[350vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[12vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        WHERE WE <br /> ARE TODAY.
                    </h2>
                </motion.div>

                <motion.div style={{ opacity: statsOpacity }} className="absolute inset-0 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-24 px-6">
                    <div className="flex flex-col items-center">
                        <span className="heading-bold text-[18vw] md:text-[12vw] lg:text-[10vw] leading-none text-white">3,100<span className="text-neon-green">+</span></span>
                        <span className="text-sm md:text-lg font-black uppercase tracking-[0.4em] text-white/60 mt-2">Screens</span>
                    </div>
                    <div className="w-px h-20 bg-white/10 hidden md:block" />
                    <div className="flex flex-col items-center">
                        <span className="heading-bold text-[18vw] md:text-[12vw] lg:text-[10vw] leading-none text-white">10<span className="text-neon-green">+</span></span>
                        <span className="text-sm md:text-lg font-black uppercase tracking-[0.4em] text-white/60 mt-2">Cities</span>
                    </div>
                </motion.div>

                <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-6">
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight">
                        Building dense <span className="text-white/60 italic">clusters first.</span>
                    </h2>
                    <p className="text-lg md:text-3xl font-black uppercase italic tracking-wide text-electric-blue text-glow-blue">
                        Because impact requires scale.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
