import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Hero = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const text1Opacity = useTransform(scrollYProgress, [0, 0.4, 0.5], [1, 1, 0]);
    const text1Scale = useTransform(scrollYProgress, [0, 0.4], [1, 0.95]);

    const text2Opacity = useTransform(scrollYProgress, [0.5, 0.6, 0.9, 1], [0, 1, 1, 0]);
    const text2Scale = useTransform(scrollYProgress, [0.5, 0.7], [1.1, 1]);

    return (
        <div ref={containerRef} className="h-[250vh] relative bg-black">
            {/* Logo Overlay */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="fixed top-12 left-1/2 -translate-x-1/2 z-50 mix-blend-difference"
            >
                <img src="/logo.png" alt="Pixelspot Logo" className="h-10 md:h-12 w-auto invert" />
            </motion.div>

            {/* Content 1 */}
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6">
                <motion.div
                    style={{ opacity: text1Opacity, scale: text1Scale }}
                    className="text-center"
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className="heading-bold text-[12vw] leading-[0.8] text-white"
                    >
                        Outdoor ads <br /> was always <br /> <span className="text-white/20 italic">powerful.</span>
                    </motion.h1>
                </motion.div>
            </div>

            {/* Content 2 */}
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 -mt-screen pointer-events-none">
                <motion.div
                    style={{ opacity: text2Opacity, scale: text2Scale }}
                    className="text-center w-full"
                >
                    <h1 className="heading-bold text-[10vw] text-white leading-[0.8]">
                        Now it's <br /> becoming <br /> <span className="text-electric-blue text-glow-blue">programmable.</span>
                    </h1>
                    <motion.div
                        className="mt-16 flex flex-col items-center space-y-8"
                    >
                        <p className="text-2xl md:text-3xl text-white/40 font-light tracking-wide max-w-3xl italic">
                            Pixelspot connects and automates <br /> digital outdoor screens.
                        </p>
                        <a
                            href="https://connect.pixelspot.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white text-black px-12 py-6 rounded-full text-sm font-black tracking-[0.3em] uppercase hover:bg-electric-blue hover:text-white transition-all duration-300 transform hover:scale-105 pointer-events-auto shadow-[0_40px_100px_rgba(255,255,255,0.1)] inline-block"
                        >
                            Check Screens
                        </a>
                    </motion.div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="fixed bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
            >
                <div className="w-px h-16 bg-gradient-to-b from-white/20 to-transparent" />
                <span className="text-[10px] uppercase tracking-[0.5em] text-white/20 font-bold">Scroll Down</span>
            </motion.div>
        </div>
    );
};
