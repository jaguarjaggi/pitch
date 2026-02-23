import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, Phone, MessageCircle } from 'lucide-react';

export const Vision = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end end"]
    });

    const text1Opacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [0, 1, 0]);
    const text2Opacity = useTransform(scrollYProgress, [0.4, 0.6, 0.8], [0, 1, 0]);

    const text3Opacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

    return (
        <section ref={containerRef} className="h-[350vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-8 text-center overflow-hidden">
                <motion.div
                    style={{ opacity: text1Opacity }}
                    className="absolute flex flex-col items-center"
                >
                    <span className="text-2xl font-black uppercase tracking-[0.5em] text-white/20 mb-12">Today</span>
                    <h2 className="heading-bold text-[8vw] md:text-[120px] leading-[0.8] mb-4">We connect</h2>
                    <h2 className="heading-bold text-[8vw] md:text-[120px] leading-[0.8] text-electric-blue text-glow-blue italic italic">screens.</h2>
                </motion.div>

                <motion.div
                    style={{ opacity: text2Opacity }}
                    className="absolute flex flex-col items-center"
                >
                    <span className="text-2xl font-black uppercase tracking-[0.5em] text-white/20 mb-12">Tomorrow</span>
                    <h2 className="heading-bold text-[8vw] md:text-[120px] leading-[0.8] mb-4">We measure</h2>
                    <h2 className="heading-bold text-[8vw] md:text-[120px] leading-[0.8] text-white/20 uppercase">and optimize.</h2>
                </motion.div>

                <motion.div
                    style={{ opacity: text3Opacity }}
                    className="flex flex-col items-center gap-12"
                >
                    <div className="flex flex-col items-center">
                        <span className="text-2xl font-black uppercase tracking-[0.5em] text-white/20 mb-12">Long term</span>
                        <h2 className="heading-bold text-[6vw] md:text-[80px] leading-[0.9] text-white">We become the <br /> infrastructure layer</h2>
                        <h2 className="heading-bold text-[6vw] md:text-[80px] leading-[0.9] text-white/30 lowercase font-light">for digital outdoor advertising.</h2>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="space-y-16 flex flex-col items-center"
                    >
                        <p className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-glow-blue px-4">Making outdoor programmable.</p>

                        <div className="flex flex-col items-center gap-12">
                            <a
                                href="https://connect.pixelspot.in"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white text-black px-16 py-8 rounded-full text-sm font-black tracking-[0.3em] uppercase hover:bg-electric-blue hover:text-white transition-all duration-500 transform hover:scale-105 active:scale-95 shadow-[0_40px_100px_rgba(255,255,255,0.1)]"
                            >
                                Check Screens
                            </a>

                            <div className="flex flex-wrap justify-center gap-8 md:gap-16 pt-8 border-t border-white/5">
                                <a href="mailto:jagpreet@pixelspot.com" className="group flex items-center gap-4 text-white/40 hover:text-white transition-colors">
                                    <Mail size={24} className="group-hover:text-electric-blue transition-colors" />
                                    <span className="text-sm font-black uppercase tracking-widest">Mail</span>
                                </a>
                                <a href="https://wa.me/917760807137" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 text-white/40 hover:text-neon-green transition-colors">
                                    <MessageCircle size={24} className="group-hover:text-neon-green transition-colors" />
                                    <span className="text-sm font-black uppercase tracking-widest">WhatsApp</span>
                                </a>
                                <a href="tel:+917760807137" className="group flex items-center gap-4 text-white/40 hover:text-white transition-colors">
                                    <Phone size={24} className="group-hover:text-electric-blue transition-colors" />
                                    <span className="text-sm font-black uppercase tracking-widest">Call</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};
