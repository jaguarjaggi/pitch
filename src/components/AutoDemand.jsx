import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const AutoDemand = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
    const flowOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.8], [0, 1, 0]);
    const finalOpacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

    const steps = [
        { num: '01', text: 'Identify nearby businesses' },
        { num: '02', text: 'Pull public contact data' },
        { num: '03', text: 'Send automated emails' },
        { num: '04', text: 'Trigger AI voice calls' },
        { num: '05', text: 'Invite businesses to advertise' },
    ];

    return (
        <section ref={containerRef} className="h-[400vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[12vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        AUTOMATED <br /> DEMAND.
                    </h2>
                    <p className="mt-6 text-base md:text-xl lg:text-2xl text-white/80 uppercase tracking-widest font-black italic px-4">
                        Screens generate demand proactively.
                    </p>
                </motion.div>

                <motion.div style={{ opacity: flowOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-10 px-6">
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + i * 0.1 }}
                            className="flex items-center gap-4 md:gap-8 group"
                        >
                            <span className="text-xs font-black tracking-[0.3em] text-white/50 group-hover:text-electric-blue transition-colors w-8">{step.num}</span>
                            <h3 className="heading-bold text-lg md:text-3xl lg:text-4xl text-white/70 group-hover:text-white transition-colors text-left">{step.text}</h3>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight">
                        Screens generate <br /> <span className="text-electric-blue text-glow-blue italic">demand proactively.</span>
                    </h2>
                </motion.div>
            </div>
        </section>
    );
};
