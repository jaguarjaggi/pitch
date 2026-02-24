import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Benefits = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
    const listOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.8], [0, 1, 0]);
    const finalOpacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

    const reasons = [
        'They keep ownership.',
        'They keep pricing control.',
        'They keep existing deals.',
        'They fill unsold inventory.',
        'They access national demand.',
    ];

    return (
        <section ref={containerRef} className="h-[400vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[12vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        WHY OWNERS <br /> JOIN.
                    </h2>
                </motion.div>

                <motion.div style={{ opacity: listOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-5 md:gap-10 px-6">
                    {reasons.map((text, i) => (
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

                <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-12 px-6">
                    <h2 className="heading-bold text-[10vw] md:text-[8vw] lg:text-[6vw] leading-tight">
                        We <span className="text-electric-blue text-glow-blue italic">empower.</span>
                    </h2>
                    <h2 className="heading-bold text-[10vw] md:text-[8vw] lg:text-[6vw] leading-tight text-white/50">
                        We don't replace.
                    </h2>
                </motion.div>
            </div>
        </section>
    );
};
