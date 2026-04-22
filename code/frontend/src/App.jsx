import React, { useState, useEffect } from 'react';
import { TrendingUp, BarChart2, DollarSign, PieChart, Activity, Shield, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [data, setData] = useState({
    prices: {
      VTN: { price: 152.4, change: 2.5 },
      TECH: { price: 2410.8, change: -1.2 },
      GREEN: { price: 86.2, change: 4.8 },
      CRYP: { price: 64800.0, change: -0.5 }
    },
    ai_prediction: "Bullish momentum detected on VTN."
  });

  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 p-6 font-mono selection:bg-indigo-500/30">
      <header className="flex justify-between items-center mb-8 border-b border-white/5 pb-6">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-600/20">
            <Activity className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tighter">QUANTIX <span className="text-indigo-500">PRO</span></h1>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-md border border-white/10 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            <Shield size={14} className="text-indigo-400" /> Secure Terminal
          </div>
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-md text-xs font-bold hover:bg-indigo-500 transition">Execute Order</button>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Market Summary */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {Object.entries(data.prices).map(([symbol, info]) => (
              <motion.div key={symbol} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4 border-white/5 bg-white/2">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase">{symbol}</span>
                  {info.change > 0 ? <ArrowUpRight className="text-emerald-400" size={14} /> : <ArrowDownRight className="text-red-400" size={14} />}
                </div>
                <div className="text-xl font-bold text-white">${info.price.toLocaleString()}</div>
                <div className={`text-[10px] font-bold mt-1 ${info.change > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                  {info.change > 0 ? '+' : ''}{info.change}%
                </div>
              </motion.div>
            ))}
          </div>

          <div className="glass-card flex-1 min-h-[450px] p-6 relative overflow-hidden bg-white/1">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <BarChart2 size={16} className="text-indigo-400" /> Real-time Price Action
              </h3>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-white/5 rounded text-[8px] font-bold">1M</span>
                <span className="px-2 py-1 bg-white/5 rounded text-[8px] font-bold">5M</span>
                <span className="px-2 py-1 bg-indigo-500 text-white rounded text-[8px] font-bold">15M</span>
              </div>
            </div>
            
            {/* Simulated Chart */}
            <div className="flex-1 flex items-end gap-1 px-4">
              {Array.from({ length: 40 }).map((_, i) => {
                const h = 30 + Math.random() * 60;
                return (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    className={`flex-1 rounded-t-sm ${Math.random() > 0.4 ? 'bg-emerald-500/40 border-t-2 border-emerald-500' : 'bg-red-500/40 border-t-2 border-red-500'}`}
                  ></motion.div>
                );
              })}
            </div>
            <div className="h-px w-full bg-white/5 mt-auto"></div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-6">
          <div className="glass-card p-6 bg-indigo-500/5 border-indigo-500/20">
            <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <TrendingUp size={16} /> AI Prediction
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed italic mb-4">
              "{data.ai_prediction}"
            </p>
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div> HIGH CONFIDENCE (89%)
            </div>
          </div>

          <div className="glass-card p-6 flex-1 bg-white/2 border-white/5">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Portfolio</h3>
            <div className="space-y-6">
              {[
                { icon: <DollarSign size={18} />, label: 'Cash Balance', value: '$45,290.00' },
                { icon: <PieChart size={18} />, label: 'Total Assets', value: '$124,800.00' },
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-600">
                    {item.icon} {item.label}
                  </div>
                  <div className="text-xl font-bold text-white">{item.value}</div>
                </div>
              ))}
            </div>
            <div className="mt-12 h-32 w-32 border-8 border-indigo-500/20 rounded-full mx-auto relative flex items-center justify-center">
              <div className="absolute inset-0 border-t-8 border-indigo-500 rounded-full -rotate-45"></div>
              <span className="text-[10px] font-bold">84% PRO</span>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-8 pt-6 border-t border-white/5 flex justify-between text-[8px] font-bold text-slate-600 uppercase tracking-widest">
        <span>© 2026 Vitarn-HQ Trading Labs</span>
        <span>Market Status: Open</span>
        <span>Latency: 4ms</span>
      </footer>
    </div>
  );
}

export default App;
