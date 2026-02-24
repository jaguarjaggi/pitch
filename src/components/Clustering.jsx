import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Clustering = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
    const clustersOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.8], [0, 1, 0]);
    const finalOpacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

    const clusters = [
        { name: 'Youth Cluster', color: 'text-electric-blue' },
        { name: 'Corporate Cluster', color: 'text-white' },
        { name: 'Fitness Cluster', color: 'text-neon-green' },
        { name: 'Retail Cluster', color: 'text-white/70' },
    ];

    return (
        <section ref={containerRef} className="h-[400vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <h2 className="heading-bold text-[11vw] md:text-[8vw] lg:text-[7vw] leading-none">
                        INTELLIGENT <br /> CLUSTERING.
                    </h2>
                    <p className="mt-6 text-base md:text-xl lg:text-2xl text-white/80 uppercase tracking-widest font-black italic px-4">
                        Similar surroundings. Grouped automatically.
                    </p>
                </motion.div>

                <motion.div style={{ opacity: clustersOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-8 md:gap-14 px-6">
                    {clusters.map((c, i) => (
                        <h3 key={i} className={`heading-bold text-2xl md:text-5xl lg:text-6xl ${c.color} tracking-tighter`}>{c.name}</h3>
                    ))}
                    <p className="mt-4 text-sm md:text-lg font-black uppercase tracking-[0.3em] text-white/60 italic max-w-2xl">
                        Media buyers register interests → System matches them to clusters.
                    </p>
                </motion.div>

                <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6">
                    <h2 className="heading-bold text-[8vw] md:text-[6vw] lg:text-[5vw] leading-tight">
                        Right audience. <br /> <span className="text-white/60 italic">Right environment.</span>
                    </h2>
                </motion.div>
            </div>
        </section>
    );
};
