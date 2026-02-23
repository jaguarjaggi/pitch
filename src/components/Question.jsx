import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Question = () => {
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
                    className="max-w-7xl mx-auto space-y-24"
                >
                    <div className="space-y-8">
                        <h2 className="heading-bold text-[10vw] md:text-[140px] leading-[0.7] mb-8">If screens <br /> are digital...</h2>
                        <h2 className="heading-bold text-[8vw] md:text-[100px] leading-[0.8] text-white/20 italic">Why can't they work <br /> <span className="text-white">like digital ads?</span></h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 border-t border-white/5">
                        {['Discover', 'Verify', 'Launch', 'Track'].map((word, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                className="text-2xl md:text-4xl font-black uppercase tracking-tightest text-white/30 hover:text-white transition-colors cursor-default"
                            >
                                {word}
                            </motion.div>
                        ))}
                    </div>

                    <h3 className="text-4xl md:text-7xl font-black uppercase italic text-white/10 tracking-tighter">That's the gap.</h3>
                </motion.div>
            </div>
        </section>
    );
};
