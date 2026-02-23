import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Global = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0.1, 0.3, 0.7, 0.9], [0, 1, 1, 0]);

    return (
        <section ref={containerRef} className="h-[200vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-8 text-center overflow-hidden">
                <motion.div
                    style={{ opacity }}
                    className="max-w-7xl mx-auto space-y-24 w-full"
                >
                    <div className="space-y-6">
                        <h2 className="heading-bold text-[8vw] md:text-[100px] leading-tight">
                            This is not <br /> <span className="text-white/20 italic">just India.</span>
                        </h2>
                        <p className="text-3xl md:text-4xl font-black uppercase tracking-widest text-white/20 italic">Global connectivity, asset-light scale.</p>
                    </div>

                    <div className="flex flex-col md:flex-row justify-center gap-12 md:gap-24 py-16 border-y border-white/5">
                        {[
                            'Pure Software',
                            'Zero Hardware Ownership',
                            'Infinite Scalability',
                            'Global Protocol'
                        ].map((text, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                className="text-2xl md:text-3xl font-black uppercase tracking-tightest text-white/40 hover:text-white transition-colors"
                            >
                                {text}
                            </motion.div>
                        ))}
                    </div>

                    <div className="relative">
                        <h3 className="heading-bold text-5xl md:text-[120px] leading-none text-white italic">
                            India is the start. <br />
                            <span className="text-white/10 uppercase not-italic tracking-tighter">The protocol is global.</span>
                        </h3>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
