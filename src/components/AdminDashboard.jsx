import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Users, MessageSquare, LogOut, Trash2, Calendar, TrendingUp } from 'lucide-react';

export const AdminDashboard = ({ onLogout }) => {
    const [activeTab, setActiveTab] = useState('visitors');

    // Get visitor data from localStorage
    const visitorData = useMemo(() => {
        const data = JSON.parse(localStorage.getItem('pixelspot_visitors') || '{}');
        const last30 = [];
        for (let i = 29; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const key = d.toISOString().slice(0, 10);
            last30.push({ date: key, count: data[key] || 0 });
        }
        return last30;
    }, []);

    const totalVisitors = visitorData.reduce((sum, d) => sum + d.count, 0);
    const todayVisitors = visitorData[visitorData.length - 1]?.count || 0;
    const maxCount = Math.max(...visitorData.map(d => d.count), 1);

    // Get leads from localStorage
    const [leads, setLeads] = useState(() => {
        return JSON.parse(localStorage.getItem('pixelspot_leads') || '[]').reverse();
    });

    const handleDeleteLead = (index) => {
        const actualIndex = leads.length - 1 - index;
        const all = JSON.parse(localStorage.getItem('pixelspot_leads') || '[]');
        all.splice(actualIndex, 1);
        localStorage.setItem('pixelspot_leads', JSON.stringify(all));
        setLeads([...all].reverse());
    };

    const handleClearAll = () => {
        if (confirm('Delete all leads?')) {
            localStorage.setItem('pixelspot_leads', '[]');
            setLeads([]);
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem('pixelspot_admin_auth');
        onLogout();
    };

    const formatDate = (iso) => {
        const d = new Date(iso);
        return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    };

    const formatShortDate = (dateStr) => {
        const d = new Date(dateStr);
        return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    };

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-lg border-b border-white/5">
                <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <a href="/" className="text-white/40 hover:text-white transition-colors text-xs font-black uppercase tracking-widest">
                            ← Site
                        </a>
                        <h1 className="heading-bold text-lg md:text-xl">Admin Panel</h1>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-white/40 hover:text-red-400 transition-colors text-xs font-black uppercase tracking-widest"
                    >
                        <LogOut size={14} />
                        Logout
                    </button>
                </div>
            </header>

            <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
                {/* Stats row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'Today', value: todayVisitors, icon: Users, color: 'text-electric-blue' },
                        { label: 'Total (30d)', value: totalVisitors, icon: TrendingUp, color: 'text-neon-green' },
                        { label: 'Leads', value: leads.length, icon: MessageSquare, color: 'text-white' },
                        { label: 'Period', value: '30 days', icon: Calendar, color: 'text-white/60' },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white/[0.03] border border-white/5 rounded-xl p-4 md:p-6"
                        >
                            <stat.icon size={16} className={`${stat.color} mb-3`} />
                            <p className={`heading-bold text-2xl md:text-3xl ${stat.color}`}>{stat.value}</p>
                            <p className="text-[10px] md:text-xs font-black uppercase tracking-widest text-white/40 mt-1">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Tabs */}
                <div className="flex gap-1 mb-6 bg-white/[0.03] rounded-xl p-1 w-fit">
                    {[
                        { id: 'visitors', label: 'Visitors', icon: Users },
                        { id: 'leads', label: 'Leads', icon: MessageSquare },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 md:px-6 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${activeTab === tab.id
                                    ? 'bg-white text-black'
                                    : 'text-white/40 hover:text-white'
                                }`}
                        >
                            <tab.icon size={14} />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Visitors Tab */}
                {activeTab === 'visitors' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        {/* Bar chart */}
                        <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-4 md:p-8 mb-6">
                            <h3 className="text-sm font-black uppercase tracking-widest text-white/50 mb-6">Daily Visitors — Last 30 Days</h3>
                            <div className="flex items-end gap-[2px] md:gap-1 h-40 md:h-52">
                                {visitorData.map((d, i) => (
                                    <div key={i} className="flex-1 flex flex-col items-center justify-end h-full group relative">
                                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-white text-black text-[9px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                            {formatShortDate(d.date)}: {d.count}
                                        </div>
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${Math.max((d.count / maxCount) * 100, d.count > 0 ? 5 : 0)}%` }}
                                            transition={{ delay: i * 0.02 }}
                                            className={`w-full rounded-sm ${d.count > 0 ? 'bg-electric-blue/60 group-hover:bg-electric-blue' : 'bg-white/5'} transition-colors min-h-0`}
                                        />
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between mt-3">
                                <span className="text-[9px] text-white/30 font-bold uppercase">{formatShortDate(visitorData[0]?.date)}</span>
                                <span className="text-[9px] text-white/30 font-bold uppercase">Today</span>
                            </div>
                        </div>

                        {/* Table */}
                        <div className="bg-white/[0.03] border border-white/5 rounded-2xl overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-white/5">
                                            <th className="text-left px-4 md:px-6 py-3 text-[10px] font-black uppercase tracking-widest text-white/40">Date</th>
                                            <th className="text-right px-4 md:px-6 py-3 text-[10px] font-black uppercase tracking-widest text-white/40">Visitors</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[...visitorData].reverse().filter(d => d.count > 0).map((d, i) => (
                                            <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                                                <td className="px-4 md:px-6 py-3 text-white/70 font-medium">{formatShortDate(d.date)}</td>
                                                <td className="px-4 md:px-6 py-3 text-right font-bold text-white">{d.count}</td>
                                            </tr>
                                        ))}
                                        {visitorData.every(d => d.count === 0) && (
                                            <tr>
                                                <td colSpan={2} className="px-6 py-10 text-center text-white/30 text-sm">No visitor data yet</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Leads Tab */}
                {activeTab === 'leads' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        {leads.length > 0 && (
                            <div className="flex justify-end mb-4">
                                <button
                                    onClick={handleClearAll}
                                    className="flex items-center gap-2 text-red-400/60 hover:text-red-400 transition-colors text-xs font-black uppercase tracking-widest"
                                >
                                    <Trash2 size={12} />
                                    Clear All
                                </button>
                            </div>
                        )}

                        <div className="space-y-3">
                            {leads.length === 0 ? (
                                <div className="bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-16 text-center">
                                    <MessageSquare size={32} className="text-white/10 mx-auto mb-4" />
                                    <p className="text-white/30 text-sm">No leads submitted yet</p>
                                </div>
                            ) : (
                                leads.map((lead, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="bg-white/[0.03] border border-white/5 rounded-xl p-4 md:p-6 group"
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex-1 min-w-0">
                                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-2">
                                                    <h4 className="font-bold text-white text-base">{lead.name}</h4>
                                                    <span className="text-[10px] text-white/30 font-bold uppercase">{lead.timestamp ? formatDate(lead.timestamp) : '—'}</span>
                                                </div>
                                                <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3">
                                                    <a href={`mailto:${lead.email}`} className="text-sm text-electric-blue hover:underline">{lead.email}</a>
                                                    <a href={`tel:${lead.mobile}`} className="text-sm text-white/60 hover:text-white transition-colors">{lead.mobile}</a>
                                                </div>
                                                <p className="text-sm text-white/50 leading-relaxed">{lead.message}</p>
                                            </div>
                                            <button
                                                onClick={() => handleDeleteLead(i)}
                                                className="text-white/10 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 shrink-0 p-1"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};
