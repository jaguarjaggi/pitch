import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Revenue = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
    const modelOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.8], [0, 1, 0]);
    const finalOpacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

    return (
        <section ref={containerRef} className="h-[400vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[12vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        REVENUE <br /> MODEL.
                    </h2>
                    <p className="mt-6 text-base md:text-xl lg:text-2xl text-white/80 uppercase tracking-widest font-black italic px-4">
                        Simple. Transparent. Scalable.
                    </p>
                </motion.div>

                <motion.div style={{ opacity: modelOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-8 md:gap-12 px-6">
                    <div className="space-y-3">
                        <h2 className="heading-bold text-[20vw] md:text-[14vw] lg:text-[10vw] text-neon-green text-glow-green leading-none">10%</h2>
                        <p className="text-lg md:text-2xl font-black uppercase tracking-wide text-white/70 italic">Flat commission on all ad spend</p>
                    </div>
                    <div className="border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-10 max-w-xl w-full space-y-3">
                        <p className="text-sm md:text-lg font-black uppercase tracking-[0.3em] text-white/60">Example:</p>
                        <p className="text-lg md:text-2xl font-black uppercase text-white">Brand spends <span className="text-electric-blue text-glow-blue">₹1,00,000</span></p>
                        <p className="text-lg md:text-2xl font-black uppercase text-white">Pixelspot earns <span className="text-neon-green text-glow-green">₹10,000</span></p>
                    </div>
                    <p className="text-base md:text-xl font-black uppercase tracking-wide text-white/70 italic">No hidden fees. No complex pricing.</p>
                </motion.div>

                <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-6">
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight">Aligned <br /> <span className="text-white/60 italic">incentives.</span></h2>
                    <div className="space-y-3 text-sm md:text-xl font-black uppercase tracking-wide text-white/70 italic">
                        <p>Screen owners earn more → <span className="text-white not-italic">We earn more.</span></p>
                        <p>Brands scale → <span className="text-white not-italic">We scale.</span></p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
