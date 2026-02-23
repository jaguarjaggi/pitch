import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const EvolutionBlock = ({ title, sub, delay, active }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`p-12 glass rounded-[32px] flex flex-col items-center text-center gap-6 relative transition-all duration-700 ${active ? 'ring-2 ring-electric-blue/50' : ''}`}
    >
        <div className="text-[10px] tracking-[0.5em] uppercase text-white/30 mb-2">Phase</div>
        <h3 className="text-3xl font-black uppercase tracking-tightest">{title}</h3>
        <p className="text-sm text-white/40 font-light leading-relaxed max-w-[200px]">{sub}</p>
        {active && <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-electric-blue animate-pulse" />}
    </motion.div>
);

export const Shift = () => {
    return (
        <section className="min-h-screen bg-black py-32 px-6 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,112,243,0.05)_0%,transparent_70%)]" />

            <div className="max-w-7xl mx-auto w-full relative z-10">
                <div className="text-center mb-32 space-y-6">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="heading-bold text-[6vw] md:text-[100px] leading-tight"
                    >
                        Static boards <br /> <span className="text-white/20">became digital.</span>
                    </motion.h2>
                    <p className="text-lg md:text-xl text-white/40 font-light italic">The hardware evolved. The process did not.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <EvolutionBlock
                        title="Static"
                        sub="Manual mounting. Weeks to update. No data."
                        delay={0.1}
                    />
                    <EvolutionBlock
                        title="Digital"
                        sub="LED screens. USB stick updates. Offline systems."
                        delay={0.2}
                    />
                    <EvolutionBlock
                        title="Connected"
                        sub="Live streaming. Remote control. Basic analytics."
                        delay={0.3}
                        active
                    />
                    <EvolutionBlock
                        title="Smart"
                        sub="AI optimization. Dynamic triggers. Full programmatic."
                        delay={0.4}
                    />
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute -bottom-1/4 -right-1/4 w-full h-full bg-electric-blue/5 blur-[120px] rounded-full" />
        </section>
    );
};
