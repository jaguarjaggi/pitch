import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Approach = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.4], [0, 1, 0]);
    const subOpacity = useTransform(scrollYProgress, [0.4, 0.6, 1], [0, 1, 1]);

    return (
        <section ref={containerRef} className="h-[250vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[14vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        OUR APPROACH.
                    </h2>
                </motion.div>

                <motion.div style={{ opacity: subOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6 gap-8 md:gap-10">
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight">
                        We start by <br /> <span className="text-electric-blue text-glow-blue italic">connecting screens.</span>
                    </h2>
                    <p className="text-lg md:text-2xl lg:text-3xl font-black text-white/70 uppercase italic tracking-wide max-w-3xl leading-relaxed px-4">
                        Because connection is the foundation of everything.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
