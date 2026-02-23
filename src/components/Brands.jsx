import React from 'react';
import { motion } from 'framer-motion';
import { Search, MousePointer2, Upload, Rocket, CheckCircle2 } from 'lucide-react';

const StepCard = ({ icon: Icon, title, sub, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="group p-10 glass rounded-[40px] hover:bg-electric-blue/5 transition-all duration-700 relative overflow-hidden"
    >
        <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity">
            <Icon size={80} strokeWidth={1} />
        </div>
        <div className="w-16 h-16 rounded-[20px] bg-electric-blue/10 flex items-center justify-center mb-8 group-hover:bg-electric-blue group-hover:text-white transition-all duration-500 transform group-hover:-rotate-6">
            <Icon size={28} className="text-electric-blue group-hover:text-white transition-colors" />
        </div>
        <h3 className="text-2xl font-black uppercase tracking-tightest mb-4 group-hover:text-electric-blue transition-colors">{title}</h3>
        <p className="text-white/40 font-light text-sm leading-relaxed">{sub}</p>
    </motion.div>
);

export const Brands = () => {
    return (
        <section className="min-h-screen bg-black py-32 px-6" id="brands">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                    <motion.h2
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="heading-bold text-[8vw] md:text-[100px] leading-tight max-w-2xl"
                    >
                        Outdoor. <br /> <span className="text-electric-blue text-glow-blue italic">Simplified.</span>
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="mb-4 text-right"
                    >
                        <p className="text-sm uppercase tracking-[0.4em] text-white/30 font-black mb-2">Platform Speed</p>
                        <p className="text-xl text-white/60 font-light italic">Minutes, not weeks.</p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StepCard
                        icon={Search}
                        title="Discover"
                        sub="Browse a nationwide network of high-impact digital screens."
                        delay={0.1}
                    />
                    <StepCard
                        icon={MousePointer2}
                        title="Segment"
                        sub="Cluster by location, footfall data, or audience demographics."
                        delay={0.2}
                    />
                    <StepCard
                        icon={Upload}
                        title="Deploy"
                        sub="Upload once. Our OS handles formatting and sync automatically."
                        delay={0.3}
                    />
                    <StepCard
                        icon={Rocket}
                        title="Optimize"
                        sub="Watch your campaign go live and adapt in real-time."
                        delay={0.4}
                    />
                </div>

                {/* Live Sync Visualization */}
                <div className="mt-24 glass rounded-[60px] p-2 overflow-hidden shadow-2xl relative group">
                    <div className="bg-[#050505] rounded-[58px] p-12 md:p-24 flex flex-col items-center relative overflow-hidden">
                        {/* Mesh background just for this box */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,112,243,0.1),transparent_50%)]" />

                        <motion.div
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="flex items-center gap-4 bg-white/5 py-4 px-10 rounded-full border border-white/10 mb-20 relative z-10"
                        >
                            <div className="w-2.5 h-2.5 rounded-full bg-neon-green shadow-[0_0_10px_#39ff14] animate-pulse" />
                            <span className="text-[10px] font-black tracking-[0.4em] uppercase text-white/60">Live Campaign Protocol Active</span>
                        </motion.div>

                        <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-12 gap-6 w-full relative z-10">
                            {[...Array(24)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0.1, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="aspect-[3/4] glass rounded-2xl overflow-hidden relative group/screen hover:border-electric-blue/50 transition-colors"
                                >
                                    <motion.div
                                        animate={{
                                            opacity: [0.2, 0.8, 0.2],
                                            filter: ["brightness(0.5)", "brightness(1.5)", "brightness(0.5)"]
                                        }}
                                        transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                                        className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 to-neon-green/10"
                                    />
                                    <div className="absolute inset-x-3 bottom-3 h-1 bg-white/10 rounded-full overflow-hidden">
                                        <motion.div
                                            animate={{ x: ["-100%", "100%"] }}
                                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                            className="h-full w-full bg-white/20"
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-20 flex gap-12 relative z-10">
                            <div className="flex flex-col items-center">
                                <span className="text-3xl font-black text-white">99.9%</span>
                                <span className="text-[9px] uppercase tracking-[0.3em] text-white/20">Sync SLA</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="text-3xl font-black text-white">&lt;2m</span>
                                <span className="text-[9px] uppercase tracking-[0.3em] text-white/20">Latency</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
