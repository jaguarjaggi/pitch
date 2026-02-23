import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Solution = () => {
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
                    <div className="space-y-6">
                        <h2 className="heading-bold text-[8vw] md:text-[120px] leading-[0.8] mb-4">We start</h2>
                        <h2 className="heading-bold text-[8vw] md:text-[120px] leading-[0.8] text-electric-blue text-glow-blue italic italic">with control.</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left max-w-5xl mx-auto">
                        <div className="p-12 border border-white/5 rounded-[40px] space-y-6 group hover:bg-white/5 transition-colors">
                            <h3 className="heading-bold text-3xl md:text-4xl text-white">The Connected Node</h3>
                            <p className="text-xl md:text-2xl text-white/30 font-light leading-relaxed italic">
                                A plug-and-play device converting <br /> any screen into a programmable asset.
                            </p>
                        </div>
                        <div className="p-12 border border-white/5 rounded-[40px] space-y-6 group hover:bg-white/5 transition-colors">
                            <h3 className="heading-bold text-3xl md:text-4xl text-white">The Owner OS</h3>
                            <p className="text-xl md:text-2xl text-white/30 font-light leading-relaxed italic">
                                Full remote access, scheduling power, <br /> and a unified multi-screen dashboard.
                            </p>
                        </div>
                    </div>

                    <p className="text-2xl md:text-3xl text-white/40 font-light max-w-2xl mx-auto leading-relaxed italic">
                        No expensive third-party software. <br />
                        No loss of ownership. <br />
                        <span className="text-white font-black not-italic uppercase tracking-widest text-glow-blue">Just Control.</span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
