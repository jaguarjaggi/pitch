import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Solution = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
    const contentOpacity = useTransform(scrollYProgress, [0.3, 0.5, 1], [0, 1, 1]);

    return (
        <section ref={containerRef} className="h-[300vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[12vw] md:text-[8vw] lg:text-[6vw] leading-none">
                        CONNECTION <br /> LAYER.
                    </h2>
                </motion.div>

                <motion.div style={{ opacity: contentOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-8 md:gap-14 px-6">
                    <p className="text-base md:text-xl lg:text-2xl font-black uppercase tracking-[0.3em] text-white/70 italic">
                        Two ways to connect a screen:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 w-full max-w-4xl">
                        <div className="p-6 md:p-10 border border-white/10 rounded-2xl md:rounded-3xl text-left space-y-3 hover:bg-white/5 transition-colors">
                            <span className="text-xs font-black uppercase tracking-[0.4em] text-electric-blue">Option 1</span>
                            <h3 className="heading-bold text-2xl md:text-4xl text-white">Pixelspot Device</h3>
                            <p className="text-sm md:text-lg text-white/70 font-light leading-relaxed italic">
                                A lightweight plug-and-play device installed behind the screen.
                            </p>
                        </div>
                        <div className="p-6 md:p-10 border border-white/10 rounded-2xl md:rounded-3xl text-left space-y-3 hover:bg-white/5 transition-colors">
                            <span className="text-xs font-black uppercase tracking-[0.4em] text-neon-green">Option 2</span>
                            <h3 className="heading-bold text-2xl md:text-4xl text-white">Android App</h3>
                            <p className="text-sm md:text-lg text-white/70 font-light leading-relaxed italic">
                                For Android-based screens, install the Pixelspot app directly.
                            </p>
                        </div>
                    </div>
                    <p className="text-lg md:text-2xl lg:text-3xl font-black uppercase text-white/70 italic tracking-wide px-4">
                        Once connected → Screen links to the Pixelspot portal.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
