import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Scalability = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
    const contentOpacity = useTransform(scrollYProgress, [0.3, 0.5, 1], [0, 1, 1]);

    const traits = ['Asset-light.', 'Scalable.', 'Expandable city by city.', 'Expandable country by country.'];

    return (
        <section ref={containerRef} className="h-[300vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[12vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        WHY THIS <br /> SCALES.
                    </h2>
                </motion.div>

                <motion.div style={{ opacity: contentOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-10 md:gap-16 px-6">
                    <div className="space-y-3">
                        <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight">We don't own screens.</h2>
                        <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight text-electric-blue text-glow-blue italic">We connect them.</h2>
                    </div>
                    <div className="flex flex-col gap-3 md:gap-5">
                        {traits.map((text, i) => (
                            <p key={i} className="text-base md:text-2xl lg:text-3xl font-black uppercase tracking-wide text-white/70 italic">{text}</p>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
