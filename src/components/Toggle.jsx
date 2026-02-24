import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

export const Toggle = () => {
    const [isOn, setIsOn] = useState(false);
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
    const portalOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.75], [0, 1, 0]);
    const toggleOpacity = useTransform(scrollYProgress, [0.75, 0.9, 1], [0, 1, 1]);

    const features = [
        'Full remote access',
        'Content scheduling',
        'Multi-screen management',
        'Live monitoring',
    ];

    return (
        <section ref={containerRef} className="h-[400vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[12vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        CONTROL <br /> PORTAL.
                    </h2>
                </motion.div>

                <motion.div style={{ opacity: portalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-10 px-6">
                    <p className="text-sm md:text-lg font-black uppercase tracking-[0.3em] text-white/60 italic">Screen owners get:</p>
                    {features.map((text, i) => (
                        <h3 key={i} className="heading-bold text-xl md:text-3xl lg:text-4xl text-white/70 hover:text-white transition-colors">
                            {text}
                        </h3>
                    ))}
                    <p className="text-lg md:text-2xl font-black uppercase tracking-wide text-white/60 italic mt-2">And a simple marketplace toggle.</p>
                </motion.div>

                <motion.div style={{ opacity: toggleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-8 md:gap-12 px-6">
                    <div
                        onClick={() => setIsOn(!isOn)}
                        className={`group cursor-pointer py-4 md:py-8 px-8 md:px-16 border ${isOn ? 'border-neon-green bg-neon-green/5' : 'border-white/20 bg-white/[0.02]'} rounded-2xl md:rounded-[50px] transition-all duration-700 flex items-center gap-6 md:gap-10`}
                    >
                        <span className={`heading-bold text-2xl md:text-5xl lg:text-6xl transition-colors duration-700 ${!isOn ? 'text-white' : 'text-white/50'}`}>OFF</span>
                        <div className={`w-14 md:w-24 h-7 md:h-12 rounded-full p-1 md:p-1.5 border ${isOn ? 'border-neon-green' : 'border-white/30'} transition-all`}>
                            <motion.div layout className={`h-full aspect-square rounded-full ${isOn ? 'bg-neon-green shadow-[0_0_20px_#39ff14]' : 'bg-white/40'}`} />
                        </div>
                        <span className={`heading-bold text-2xl md:text-5xl lg:text-6xl transition-colors duration-700 ${isOn ? 'text-neon-green text-glow-green' : 'text-white/50'}`}>ON</span>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div key={isOn ? 'on' : 'off'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-3">
                            <p className="text-lg md:text-2xl lg:text-3xl font-black uppercase tracking-tight px-4">
                                {isOn ? 'Screen is listed on Pixelspot.' : 'Screen is hidden from marketplace.'}
                            </p>
                            <p className="text-sm md:text-xl text-white/70 italic uppercase tracking-wide font-black">
                                {isOn ? 'Full ownership remains with you. Always.' : 'You remain in full control.'}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};
