import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

export const Toggle = () => {
    const [isOn, setIsOn] = useState(false);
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
                    <h2 className="heading-bold text-[6vw] md:text-[80px] leading-tight">
                        Inside the app, <br /> sits <span className="text-electric-blue text-glow-blue italic italic">a simple switch.</span>
                    </h2>

                    <div className="flex flex-col items-center gap-16">
                        <div
                            onClick={() => setIsOn(!isOn)}
                            className={`group cursor-pointer py-12 px-24 border ${isOn ? 'border-neon-green bg-neon-green/5' : 'border-white/10 bg-white/[0.02]'} rounded-[60px] transition-all duration-700 flex items-center gap-12`}
                        >
                            <span className={`heading-bold text-[5vw] md:text-[80px] transition-colors duration-700 ${!isOn ? 'text-white' : 'text-white/20'}`}>OFF</span>
                            <div className={`w-32 h-16 rounded-full p-2 border ${isOn ? 'border-neon-green' : 'border-white/20'} transition-all`}>
                                <motion.div
                                    layout
                                    className={`h-full aspect-square rounded-full ${isOn ? 'bg-neon-green shadow-[0_0_40px_#39ff14]' : 'bg-white/20'}`}
                                />
                            </div>
                            <span className={`heading-bold text-[5vw] md:text-[80px] transition-colors duration-700 ${isOn ? 'text-neon-green text-glow-green' : 'text-white/20'}`}>LIVE</span>
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={isOn ? 'on' : 'off'}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-4"
                            >
                                <p className="text-3xl md:text-4xl font-black uppercase tracking-tightest">
                                    {isOn ? 'The screen is now a live asset.' : 'The screen is private property.'}
                                </p>
                                <p className="text-xl md:text-2xl text-white/20 italic uppercase tracking-widest font-black">
                                    {isOn ? 'National demand ingress active.' : 'Protocol disengaged.'}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <h3 className="heading-bold text-3xl md:text-5xl text-white/20 uppercase tracking-tighter italic">
                        The owner stays in control. <span className="text-white">Always.</span>
                    </h3>
                </motion.div>
            </div>
        </section>
    );
};
