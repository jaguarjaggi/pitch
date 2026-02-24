import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Eye, EyeOff } from 'lucide-react';

const ADMIN_PASSWORD = 'pixelspot2024';

export const AdminLogin = ({ onLogin }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password === ADMIN_PASSWORD) {
            sessionStorage.setItem('pixelspot_admin_auth', 'true');
            onLogin();
        } else {
            setError('Invalid password');
            setTimeout(() => setError(''), 3000);
        }
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center px-6">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-sm"
            >
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 border border-white/10 mb-6">
                        <Lock size={24} className="text-white/60" />
                    </div>
                    <h1 className="heading-bold text-3xl md:text-4xl">Admin</h1>
                    <p className="mt-2 text-sm text-white/50 font-medium">Enter password to continue</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            autoFocus
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 pr-12 text-white text-base placeholder:text-white/30 focus:outline-none focus:border-electric-blue/50 focus:ring-1 focus:ring-electric-blue/20 transition-all"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>

                    {error && (
                        <motion.p
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-400 text-sm font-medium text-center"
                        >
                            {error}
                        </motion.p>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-white text-black font-black uppercase tracking-[0.2em] text-xs py-4 rounded-xl hover:bg-electric-blue hover:text-white transition-all duration-300"
                    >
                        Login
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <a href="/" className="text-xs text-white/30 hover:text-white/60 transition-colors font-bold uppercase tracking-widest">
                        ← Back to site
                    </a>
                </div>
            </motion.div>
        </div>
    );
};
