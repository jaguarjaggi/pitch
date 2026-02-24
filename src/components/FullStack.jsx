import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const FullStack = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
    const stackOpacity = useTransform(scrollYProgress, [0.3, 0.5, 1], [0, 1, 1]);

    const layers = [
        { num: '01', label: 'Connection', desc: 'Device / App' },
        { num: '02', label: 'Control Portal', desc: 'Owner OS' },
        { num: '03', label: 'Data Collection', desc: 'Measure & Track' },
        { num: '04', label: 'Smart Tags', desc: 'Autonomous Context' },
        { num: '05', label: 'Automation', desc: 'Conditional Logic' },
        { num: '06', label: 'AI Optimization', desc: 'Predict & Improve' },
    ];

    return (
        <section ref={containerRef} className="h-[300vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[14vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        THE FULL <br /> STACK.
                    </h2>
                    <p className="mt-6 text-base md:text-xl lg:text-2xl text-white/80 uppercase tracking-widest font-black italic px-4">
                        An intelligent outdoor network.
                    </p>
                </motion.div>

                <motion.div style={{ opacity: stackOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-3 md:gap-5 px-6 w-full">
                    {layers.map((layer, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + i * 0.1 }}
                            className="flex items-center gap-4 md:gap-10 group w-full max-w-3xl"
                        >
                            <span className="text-xs font-black tracking-[0.3em] text-white/50 group-hover:text-electric-blue transition-colors w-8 shrink-0">{layer.num}</span>
                            <div className="flex-1 flex flex-col md:flex-row items-start md:items-baseline gap-1 md:gap-6 border-b border-white/10 pb-3 text-left">
                                <span className="heading-bold text-lg md:text-3xl text-white group-hover:text-electric-blue transition-colors">{layer.label}</span>
                                <span className="text-xs md:text-lg font-black uppercase tracking-wide text-white/60 italic">{layer.desc}</span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
