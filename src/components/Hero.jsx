import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Hero = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.4, 0.5], [1, 1, 0]);
    const titleScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.9]);

    return (
        <div ref={containerRef} className="h-[200vh] relative bg-black">
            {/* Logo */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="fixed top-6 md:top-10 left-1/2 -translate-x-1/2 z-50 mix-blend-difference"
            >
                <img src="/logo.png" alt="Pixelspot" className="h-6 md:h-10 w-auto invert" />
            </motion.div>

            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8">
                <motion.div
                    style={{ opacity: titleOpacity, scale: titleScale }}
                    className="text-center w-full"
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className="heading-bold text-[14vw] md:text-[12vw] lg:text-[10vw] leading-[0.85] text-white"
                    >
                        Pixelspot
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 1.5 }}
                        className="mt-6 md:mt-8 text-base md:text-xl lg:text-2xl text-white/80 font-light tracking-[0.15em] md:tracking-[0.2em] uppercase italic px-4"
                    >
                        Making Outdoor Ads Work Like Digital Ads
                    </motion.p>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="fixed bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3"
            >
                <div className="w-px h-10 md:h-14 bg-gradient-to-b from-white/40 to-transparent" />
                <span className="text-[8px] md:text-[10px] uppercase tracking-[0.5em] text-white/50 font-bold">Scroll</span>
            </motion.div>
        </div>
    );
};
