import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Shift = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [0, 1, 0]);
    const contentOpacity = useTransform(scrollYProgress, [0.4, 0.6, 0.8], [0, 1, 0]);
    const finalOpacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

    const screens = [
        'LED video walls.',
        'Mall displays.',
        'Airport panels.',
        'Smart city screens.'
    ];

    return (
        <section ref={containerRef} className="h-[300vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[14vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        THE SHIFT.
                    </h2>
                    <p className="mt-6 text-base md:text-xl lg:text-2xl text-white/80 uppercase tracking-widest font-black italic px-4">
                        Static hoardings became digital screens.
                    </p>
                </motion.div>

                <motion.div style={{ opacity: contentOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-10">
                    {screens.map((text, i) => (
                        <h3 key={i} className="heading-bold text-xl md:text-4xl lg:text-5xl text-white/70 uppercase tracking-tighter">
                            {text}
                        </h3>
                    ))}
                </motion.div>

                <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6">
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight">
                        The hardware <br /> <span className="text-neon-green text-glow-green italic">became digital.</span>
                    </h2>
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight text-white/50 uppercase">
                        The system did not.
                    </h2>
                </motion.div>
            </div>
        </section>
    );
};
