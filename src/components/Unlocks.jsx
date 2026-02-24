import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Unlocks = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
    const stepsOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.8], [0, 1, 0]);
    const finalOpacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

    const steps = [
        { num: '01', title: 'Filter by city' },
        { num: '02', title: 'Select clusters' },
        { num: '03', title: 'Check availability' },
        { num: '04', title: 'Upload creatives' },
        { num: '05', title: 'Launch instantly' }
    ];

    return (
        <section ref={containerRef} className="h-[400vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[12vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        HOW BRANDS <br /> USE IT.
                    </h2>
                </motion.div>

                <motion.div style={{ opacity: stepsOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-4 md:gap-0 px-4">
                    <p className="text-sm md:text-lg font-black uppercase tracking-[0.3em] text-white/60 italic mb-4 md:mb-8">Brands can:</p>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-0 border border-white/10 rounded-xl md:rounded-3xl overflow-hidden w-full max-w-5xl">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.3 + i * 0.1 }}
                                className={`p-4 md:p-8 lg:p-10 flex flex-col items-center gap-2 md:gap-4 group hover:bg-white/5 transition-colors ${i !== 4 ? 'md:border-r border-white/10' : ''} ${i === 4 ? 'col-span-2 md:col-span-1' : ''}`}
                            >
                                <span className="text-[10px] md:text-xs font-black tracking-[0.4em] text-white/50 group-hover:text-electric-blue transition-colors">{step.num}</span>
                                <span className="heading-bold text-base md:text-xl lg:text-2xl">{step.title}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-12 px-6">
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight">Outdoor <br /> <span className="text-electric-blue text-glow-blue italic">becomes simple.</span></h2>
                    <div className="flex flex-col md:flex-row gap-4 md:gap-12">
                        {['No calls.', 'No negotiation.', 'No delays.'].map((text, i) => (
                            <span key={i} className="text-base md:text-xl lg:text-2xl font-black uppercase tracking-tight text-white/70 italic">{text}</span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
