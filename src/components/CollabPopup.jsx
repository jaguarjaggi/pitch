import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle } from 'lucide-react';

export const CollabPopup = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', mobile: '', message: '' });

    useEffect(() => {
        // Don't show if already shown this session
        if (sessionStorage.getItem('pixelspot_popup_shown')) return;

        const handleScroll = () => {
            const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
            if (scrollPercent > 0.5) {
                setIsOpen(true);
                sessionStorage.setItem('pixelspot_popup_shown', 'true');
                window.removeEventListener('scroll', handleScroll);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const lead = { ...form, timestamp: new Date().toISOString() };
        const existing = JSON.parse(localStorage.getItem('pixelspot_leads') || '[]');
        existing.push(lead);
        localStorage.setItem('pixelspot_leads', JSON.stringify(existing));
        setSubmitted(true);
        setTimeout(() => {
            setIsOpen(false);
            setSubmitted(false);
            setForm({ name: '', email: '', mobile: '', message: '' });
        }, 3000);
    };

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
                    onClick={() => setIsOpen(false)}
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, y: 60, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 60, scale: 0.95 }}
                        transition={{ type: 'spring', damping: 25 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl"
                    >
                        {/* Close */}
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 z-10 p-2 text-white/40 hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <AnimatePresence mode="wait">
                            {!submitted ? (
                                <motion.div
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="p-6 md:p-10"
                                >
                                    <div className="mb-6 md:mb-8">
                                        <h3 className="heading-bold text-2xl md:text-4xl leading-tight">
                                            Let's <span className="text-electric-blue italic">collaborate.</span>
                                        </h3>
                                        <p className="mt-2 text-sm md:text-base text-white/60 font-medium">
                                            Tell us about yourself — how can we work together?
                                        </p>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div>
                                            <input
                                                type="text"
                                                name="name"
                                                value={form.name}
                                                onChange={handleChange}
                                                required
                                                placeholder="Your Name"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 md:py-4 text-white text-sm md:text-base placeholder:text-white/30 focus:outline-none focus:border-electric-blue/50 focus:ring-1 focus:ring-electric-blue/20 transition-all"
                                            />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <input
                                                type="email"
                                                name="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                required
                                                placeholder="Email"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 md:py-4 text-white text-sm md:text-base placeholder:text-white/30 focus:outline-none focus:border-electric-blue/50 focus:ring-1 focus:ring-electric-blue/20 transition-all"
                                            />
                                            <input
                                                type="tel"
                                                name="mobile"
                                                value={form.mobile}
                                                onChange={handleChange}
                                                required
                                                placeholder="Mobile"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 md:py-4 text-white text-sm md:text-base placeholder:text-white/30 focus:outline-none focus:border-electric-blue/50 focus:ring-1 focus:ring-electric-blue/20 transition-all"
                                            />
                                        </div>
                                        <div>
                                            <textarea
                                                name="message"
                                                value={form.message}
                                                onChange={handleChange}
                                                required
                                                rows={3}
                                                placeholder="How can we help each other?"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 md:py-4 text-white text-sm md:text-base placeholder:text-white/30 focus:outline-none focus:border-electric-blue/50 focus:ring-1 focus:ring-electric-blue/20 transition-all resize-none"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            className="w-full bg-white text-black font-black uppercase tracking-[0.2em] text-xs md:text-sm py-4 rounded-xl hover:bg-electric-blue hover:text-white transition-all duration-300 flex items-center justify-center gap-3"
                                        >
                                            <Send size={16} />
                                            Submit
                                        </button>
                                    </form>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="p-10 md:p-16 flex flex-col items-center justify-center text-center gap-6"
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: 'spring', damping: 12 }}
                                    >
                                        <CheckCircle size={48} className="text-neon-green" />
                                    </motion.div>
                                    <h3 className="heading-bold text-2xl md:text-3xl">Thank you!</h3>
                                    <p className="text-sm md:text-base text-white/60">We'll get back to you soon.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
