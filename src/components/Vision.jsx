import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, Phone, MessageCircle } from 'lucide-react';

export const Vision = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.08, 0.2], [0, 1, 0]);
    const todayOpacity = useTransform(scrollYProgress, [0.2, 0.28, 0.4], [0, 1, 0]);
    const tomorrowOpacity = useTransform(scrollYProgress, [0.4, 0.48, 0.6], [0, 1, 0]);
    const finalOpacity = useTransform(scrollYProgress, [0.6, 0.72, 1], [0, 1, 1]);

    return (
        <section ref={containerRef} className="h-[500vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[14vw] md:text-[10vw] lg:text-[8vw] leading-none">
                        THE VISION.
                    </h2>
                </motion.div>

                <motion.div style={{ opacity: todayOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-8 px-6">
                    <span className="text-sm md:text-lg font-black uppercase tracking-[0.4em] text-white/60 italic">Today</span>
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight">We connect</h2>
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight text-electric-blue text-glow-blue italic">screens.</h2>
                </motion.div>

                <motion.div style={{ opacity: tomorrowOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-8 px-6">
                    <span className="text-sm md:text-lg font-black uppercase tracking-[0.4em] text-white/60 italic">Tomorrow</span>
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight">We measure</h2>
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight text-white/60 italic">and optimize.</h2>
                </motion.div>

                <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-10 px-6 w-full">
                    <span className="text-sm md:text-lg font-black uppercase tracking-[0.4em] text-white/60 italic">Long term</span>
                    <div className="space-y-2">
                        <h2 className="heading-bold text-[6vw] md:text-[5vw] lg:text-[4vw] leading-tight text-white">We become the infrastructure layer</h2>
                        <h2 className="heading-bold text-[6vw] md:text-[5vw] lg:text-[4vw] leading-tight text-white/60 italic">for digital outdoor advertising.</h2>
                    </div>
                    <p className="text-lg md:text-3xl font-black uppercase italic tracking-tight text-electric-blue text-glow-blue">
                        Making outdoor programmable.
                    </p>

                    <a
                        href="https://connect.pixelspot.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white text-black px-10 md:px-14 py-4 md:py-6 rounded-full text-xs md:text-sm font-black tracking-[0.3em] uppercase hover:bg-electric-blue hover:text-white transition-all duration-500 transform hover:scale-105 active:scale-95 shadow-[0_40px_100px_rgba(255,255,255,0.1)] inline-block"
                    >
                        Check Screens
                    </a>

                    <div className="flex flex-wrap justify-center gap-6 md:gap-14 pt-6 border-t border-white/10 w-full max-w-xl">
                        <a href="mailto:jagpreet@pixelspot.com" className="group flex items-center gap-2 md:gap-3 text-white/60 hover:text-white transition-colors">
                            <Mail size={18} className="md:w-5 md:h-5 group-hover:text-electric-blue transition-colors" />
                            <span className="text-[10px] md:text-xs font-black uppercase tracking-widest">Mail</span>
                        </a>
                        <a href="https://wa.me/917760807137" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 md:gap-3 text-white/60 hover:text-neon-green transition-colors">
                            <MessageCircle size={18} className="md:w-5 md:h-5 group-hover:text-neon-green transition-colors" />
                            <span className="text-[10px] md:text-xs font-black uppercase tracking-widest">WhatsApp</span>
                        </a>
                        <a href="tel:+917760807137" className="group flex items-center gap-2 md:gap-3 text-white/60 hover:text-white transition-colors">
                            <Phone size={18} className="md:w-5 md:h-5 group-hover:text-electric-blue transition-colors" />
                            <span className="text-[10px] md:text-xs font-black uppercase tracking-widest">Call</span>
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
