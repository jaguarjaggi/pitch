import React from 'react';
import { motion } from 'framer-motion';

export const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[95%] md:w-max px-8 py-4 glass rounded-full flex items-center justify-between md:gap-12"
        >
            <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-white rounded-sm rotate-45 flex items-center justify-center overflow-hidden">
                    <div className="w-full h-1/2 bg-electric-blue absolute top-0" />
                </div>
                <span className="text-lg font-black tracking-tightest font-heading">PIXELSPOT</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
                {['Platform', 'Network', 'Brands', 'Data'].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        className="text-[10px] uppercase font-bold tracking-[0.25em] text-white/50 hover:text-white transition-colors"
                    >
                        {item}
                    </a>
                ))}
            </div>

            <button className="bg-white text-black px-5 py-2 rounded-full text-[11px] font-black tracking-widest uppercase hover:bg-electric-blue hover:text-white transition-all duration-500 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                Connect
            </button>
        </motion.nav>
    );
};
