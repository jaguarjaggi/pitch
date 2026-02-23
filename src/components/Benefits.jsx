import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Benefits = () => {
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
                            We don't replace them. <br /> <span className="text-electric-blue text-glow-blue italic">We empower them.</span>
                        </h2>
                        <p className="text-2xl md:text-3xl font-black uppercase tracking-widest text-white/20 italic">Why screen owners join:</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
                        {[
                            'Keep Ownership',
                            'Keep Existing Deals',
                            'Control Pricing',
                            'Fill Unsold space',
                            'Access new demand'
                        ].map((text, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                className="p-10 border border-white/5 rounded-[40px] flex flex-col items-center justify-center group hover:bg-white/5 transition-all"
                            >
                                <span className="heading-bold text-2xl md:text-3xl leading-tight group-hover:text-electric-blue transition-colors">{text}</span>
                            </motion.div>
                        ))}
                    </div>

                    <div className="p-16 border-t border-white/5">
                        <p className="heading-bold text-3xl md:text-6xl leading-tight">
                            Ownership is <span className="text-white/20 italic">decentralized.</span> <br />
                            Demand is <span className="text-white">centralized.</span>
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
