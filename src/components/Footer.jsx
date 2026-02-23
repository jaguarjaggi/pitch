import React from 'react';
import { Twitter, Linkedin, Instagram, ArrowUpRight, Globe } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-black py-32 px-6 border-t border-white/5 relative overflow-hidden">
            {/* Decorative Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-electric-blue/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32">
                    <div className="space-y-10">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 glass rounded rotate-12 flex items-center justify-center">
                                <div className="w-3 h-3 bg-white" />
                            </div>
                            <span className="text-2xl font-black tracking-tightest font-heading">PIXELSPOT</span>
                        </div>
                        <p className="text-white/30 font-light max-w-xs leading-relaxed italic text-sm">
                            Making outdoor advertising work with the same speed, precision, and efficiency as digital ads.
                            Programmable. Measurable. Asset-light.
                        </p>
                        <div className="flex gap-4">
                            {[Twitter, Linkedin, Instagram].map((Icon, i) => (
                                <a key={i} href="#" className="w-12 h-12 glass rounded-[14px] flex items-center justify-center hover:bg-electric-blue hover:text-white transition-all duration-500 group transform hover:-translate-y-1">
                                    <Icon size={18} className="text-white/40 group-hover:text-white" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.5em] mb-10 text-white/20">Protocol</h4>
                        <ul className="space-y-5">
                            {['Network Map', 'Live Campaign', 'Analytics', 'Automation'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-white/40 hover:text-electric-blue transition-colors flex items-center gap-2 group text-sm font-bold uppercase tracking-widest">
                                        {item} <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.5em] mb-10 text-white/20">Company</h4>
                        <ul className="space-y-5">
                            {['Vision', 'The Shift', 'Data Layer', 'Resources'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-white/40 hover:text-electric-blue transition-colors flex items-center gap-2 group text-sm font-bold uppercase tracking-widest">
                                        {item} <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-10">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20">Protocol Updates</h4>
                        <p className="text-white/40 text-sm font-light leading-relaxed">Join 2,000+ brand owners stay updated with the future of outdoor ads.</p>
                        <div className="flex bg-white/5 border border-white/10 rounded-full p-1.5 focus-within:border-electric-blue/50 transition-colors">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="bg-transparent border-none px-6 py-2 text-sm focus:outline-none w-full text-white placeholder:text-white/20"
                            />
                            <button className="bg-white text-black px-8 py-3 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-electric-blue hover:text-white transition-all">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-10 pt-10 border-t border-white/5">
                    <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.4em] text-white/10 font-black">
                        <Globe size={12} />
                        <span>Pixelspot Protocol V4.2.0-Live</span>
                    </div>
                    <p className="text-[9px] uppercase tracking-[0.4em] text-white/10 font-black">© 2024 Pixelspot Technology. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};
