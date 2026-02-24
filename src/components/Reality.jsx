import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Reality = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.25], [0, 1, 0]);
    const listOpacity = useTransform(scrollYProgress, [0.25, 0.35, 0.55], [0, 1, 0]);
    const impactOpacity = useTransform(scrollYProgress, [0.55, 0.65, 0.85], [0, 1, 0]);
    const finalOpacity = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]);

    const items = ['Before websites.', 'Before Google.', 'Before Meta.'];
    const impacts = [
        { label: 'Billboards', value: 'Awareness' },
        { label: 'Airports', value: 'Presence' },
        { label: 'Cities', value: 'Impact' }
    ];

    return (
        <section ref={containerRef} className="h-[400vh] bg-black relative">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 md:px-8 text-center overflow-hidden">

                {/* Stage 1 */}
                <motion.div style={{ opacity: titleOpacity }} className="absolute inset-0 flex items-center justify-center px-6">
                    <h2 className="heading-bold text-[10vw] md:text-[8vw] lg:text-[6vw] leading-none">
                        Outdoor was always <br className="hidden md:block" /> <span className="text-white/60 italic">powerful.</span>
                    </h2>
                </motion.div>

                {/* Stage 2 */}
                <motion.div style={{ opacity: listOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6 md:gap-12">
                    {items.map((text, i) => (
                        <h3 key={i} className="heading-bold text-2xl md:text-5xl lg:text-6xl text-white/70 italic uppercase tracking-tighter">
                            {text}
                        </h3>
                    ))}
                    <p className="mt-6 text-xl md:text-3xl lg:text-4xl font-black uppercase tracking-widest text-white">Outdoor built brands.</p>
                </motion.div>

                {/* Stage 3 */}
                <motion.div style={{ opacity: impactOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-10 md:gap-20">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-24">
                        {impacts.map((item, i) => (
                            <div key={i} className="flex flex-col items-center gap-3">
                                <span className="text-sm md:text-lg font-black uppercase tracking-[0.4em] text-white/60">{item.label}</span>
                                <span className="heading-bold text-3xl md:text-5xl text-white">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Stage 4 */}
                <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-6">
                    <h2 className="heading-bold text-[10vw] md:text-[8vw] lg:text-[6vw] leading-tight px-4">
                        Outdoor never <br /> <span className="text-white/60 italic">disappeared.</span>
                    </h2>
                    <p className="text-2xl md:text-5xl font-black uppercase text-electric-blue text-glow-blue italic">
                        It evolved.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
