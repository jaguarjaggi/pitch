import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Traction = () => {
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
                        <h2 className="heading-bold text-[6vw] md:text-[80px] leading-tight">
                            Building clusters <br /> <span className="text-white/20 italic">at scale.</span>
                        </h2>
                        <p className="text-2xl md:text-3xl font-black uppercase tracking-widest text-white/20 italic">Where we are today:</p>
                    </div>

                    <div className="flex flex-col md:flex-row justify-center gap-12 md:gap-32">
                        <div className="flex flex-col items-center">
                            <span className="heading-bold text-[10vw] md:text-[140px] leading-none">3,100<span className="text-neon-green">+</span></span>
                            <span className="text-xl md:text-2xl font-black uppercase tracking-[0.5em] text-white/20 mt-4">Screens</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="heading-bold text-[10vw] md:text-[140px] leading-none">10<span className="text-neon-green">+</span></span>
                            <span className="text-xl md:text-2xl font-black uppercase tracking-[0.5em] text-white/20 mt-4">Cities</span>
                        </div>
                    </div>

                    <div className="max-w-3xl mx-auto">
                        <p className="text-3xl md:text-5xl text-white/50 font-light italic leading-relaxed">
                            Impact requires scale. <br />
                            <span className="text-white font-bold not-italic font-heading text-glow-blue uppercase">We are building impact.</span>
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
