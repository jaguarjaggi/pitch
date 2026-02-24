import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const DataLayer = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
    const metricsOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.8], [0, 1, 0]);
    const finalOpacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

    const metrics = [
        { label: 'Dwell Time', value: 'Measured' },
        { label: 'Footfall', value: 'Tracked' },
        { label: 'Attention', value: 'Estimated' },
        { label: 'Traffic', value: 'Time-of-day' },
        { label: 'Location', value: 'Activity Signals' },
    ];

    return (
        <section ref={containerRef} className="h-[400vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[14vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        THE DATA <br /> LAYER.
                    </h2>
                    <p className="mt-6 text-base md:text-xl lg:text-2xl text-white/80 uppercase tracking-widest font-black italic px-4">
                        Once connected, screens become measurable.
                    </p>
                </motion.div>

                <motion.div style={{ opacity: metricsOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-10 px-6">
                    <p className="text-sm md:text-lg font-black uppercase tracking-[0.3em] text-white/60 italic mb-4">We capture:</p>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-12">
                        {metrics.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + i * 0.1 }}
                                className="flex flex-col items-center gap-2"
                            >
                                <span className="heading-bold text-lg md:text-2xl text-white">{item.value}</span>
                                <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-white/60">{item.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight">
                        Outdoor becomes <br /> <span className="text-neon-green text-glow-green italic">data-driven.</span>
                    </h2>
                </motion.div>
            </div>
        </section>
    );
};
