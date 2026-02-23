import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Reality = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const textOpacity = useTransform(scrollYProgress, [0.1, 0.3, 0.7, 0.9], [0, 1, 1, 0]);
    const yTranslate = useTransform(scrollYProgress, [0.1, 0.3], [40, 0]);

    return (
        <section ref={containerRef} className="h-[200vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-8 text-center overflow-hidden">
                <motion.div
                    style={{ opacity: textOpacity, y: yTranslate }}
                    className="max-w-7xl mx-auto space-y-24"
                >
                    <h2 className="heading-bold text-[6vw] md:text-[80px] leading-tight">
                        Outdoor advertising <br /> <span className="text-white/20 italic">never disappeared.</span>
                    </h2>

                    <div className="flex flex-col md:flex-row justify-center gap-12 md:gap-24">
                        {['Before websites.', 'Before Google.', 'Before Meta.'].map((text, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.5 + i * 0.2 }}
                                className="text-2xl md:text-3xl font-black uppercase tracking-tightest text-white/40 italic"
                            >
                                {text}
                            </motion.div>
                        ))}
                    </div>

                    <div className="pt-24 border-t border-white/5">
                        <h3 className="heading-bold text-[4vw] md:text-[60px] text-white/20 uppercase leading-none">
                            The hardware evolved. <br />
                            <span className="text-white italic">But the system behind it did not.</span>
                        </h3>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
