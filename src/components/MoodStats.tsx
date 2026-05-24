import { motion } from 'motion/react';
import { Mood, PredictionResult, TypingMetrics } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { 
  Smile, Frown, AlertTriangle, Cloud, Zap, 
  Activity, History, Info
} from 'lucide-react';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';
import React, { useEffect } from 'react';

interface MoodStatsProps {
  result: PredictionResult;
  metrics: TypingMetrics;
}

const moodMeta = {
  [Mood.HAPPY]: { 
    icon: Smile, color: 'text-yellow-400', bg: 'bg-yellow-400/20', 
    gradient: 'from-yellow-500/20 to-orange-500/20', border: 'border-yellow-400/30', 
    label: 'HAPPY', button: 'Enjoy & Be Happy', 
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=1200&auto=format&fit=crop'
  },
  [Mood.SAD]: { 
    icon: Cloud, color: 'text-blue-400', bg: 'bg-blue-400/20', 
    gradient: 'from-blue-600/20 to-slate-800/20', border: 'border-blue-400/30', 
    label: 'SAD', button: 'Find Inspiration', 
    image: 'https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?w=1200&auto=format&fit=crop' 
  },
  [Mood.STRESSED]: { 
    icon: AlertTriangle, color: 'text-rose-400', bg: 'bg-rose-400/20', 
    gradient: 'from-rose-600/20 to-orange-900/20', border: 'border-rose-400/30', 
    label: 'STRESSED', button: 'Unwind & Relax', 
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1200&auto=format&fit=crop' 
  },
  [Mood.NEUTRAL]: { 
    icon: Activity, color: 'text-slate-400', bg: 'bg-slate-400/20', 
    gradient: 'from-slate-600/20 to-slate-900/20', border: 'border-slate-400/30', 
    label: 'NEUTRAL', button: 'Maintain Focus', 
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200' 
  },
  [Mood.EXCITED]: { 
    icon: Zap, color: 'text-orange-400', bg: 'bg-orange-400/20', 
    gradient: 'from-orange-500/20 to-rose-500/20', border: 'border-orange-400/30', 
    label: 'EXCITED', button: 'Keep the Energy', 
    image: 'https://images.unsplash.com/photo-1514525253361-bee8d407029c?w=1200&auto=format&fit=crop' 
  },
};

export default function MoodStats({ result, metrics }: MoodStatsProps) {
  const meta = moodMeta[result.mood];
  const Icon = meta.icon;

  useEffect(() => {
    if (result.mood === Mood.EXCITED || result.mood === Mood.HAPPY) {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 },
        colors: [result.mood === Mood.EXCITED ? '#F97316' : '#FACC15', '#ffffff']
      });
    }
  }, [result.mood]);

  const radarData = [
    { subject: 'Speed', A: Math.min(metrics.wpm * 1.5, 100), fullMark: 100 },
    { subject: 'Precision', A: Math.max(100 - (metrics.backspaces * 5), 0), fullMark: 100 },
    { subject: 'Flow', A: Math.max(100 - (metrics.avgDelay / 10), 0), fullMark: 100 },
    { subject: 'Expression', A: Math.min(metrics.emojiCount * 25, 100), fullMark: 100 },
    { subject: 'Sentiment', A: result.confidence, fullMark: 100 },
  ];

  const trendData = [
    { time: '09:00', intensity: 30, color: 'rgba(255, 255, 255, 0.05)' },
    { time: '10:00', intensity: 45, color: 'rgba(255, 255, 255, 0.1)' },
    { time: '11:00', intensity: 25, color: 'rgba(34, 211, 238, 0.3)' },
    { time: '12:00', intensity: 60, color: 'rgba(34, 211, 238, 0.5)' },
    { time: '13:00', intensity: 85, color: 'rgba(34, 211, 238, 0.8)' },
    { time: 'NOW', intensity: 100, color: meta.bg.split(' ')[0].replace('/20', '') },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12 py-8"
    >
      {/* Main Result Card */}
      <div className={cn("relative rounded-[2rem] p-10 border overflow-hidden flex flex-col md:flex-row items-center gap-12 shadow-2xl bg-gradient-to-r", meta.gradient, meta.border)}>
        {/* Decorative Background Glow */}
        <div className={cn("absolute -right-20 -top-20 w-80 h-80 rounded-full blur-[120px] opacity-20", meta.bg)} />
        
        <div className="relative flex-shrink-0 w-64 h-64 bg-white/10 rounded-full border border-white/20 overflow-hidden backdrop-blur-2xl flex items-center justify-center shadow-inner">
          {result.mood === Mood.HAPPY ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-tr from-yellow-500/25 via-orange-500/10 to-yellow-400/20">
              <Smile className="w-28 h-28 text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)] animate-[pulse_2s_infinite_ease-in-out]" />
            </div>
          ) : (
            <motion.img 
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2 }}
              src={meta.image} 
              alt={result.mood}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out object-center"
            />
          )}
          <div className={cn("absolute inset-0 border-4 border-dashed rounded-full animate-[spin_60s_linear_infinite] opacity-20", meta.border)} />
        </div>
        
        <div className="relative flex flex-col gap-4 flex-grow">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-3"
          >
             <span className={cn("px-4 py-1.5 border text-[11px] font-black rounded-full uppercase tracking-[0.2em] shadow-lg", meta.bg, meta.border, meta.color)}>
              Predicted Mood
            </span>
            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">{result.confidence}% Model Confidence</span>
          </motion.div>

          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-7xl md:text-8xl font-black text-white italic tracking-tighter leading-none"
          >
            {meta.label}
          </motion.h2>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl text-slate-300 font-light max-w-xl leading-relaxed italic"
          >
            "{result.motivation}"
          </motion.p>

          <div className="flex flex-wrap items-center gap-8 mt-6">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Inference confidence</span>
              <div className="flex items-baseline gap-1">
                <span className={cn("text-4xl font-display font-black tracking-tighter", meta.color)}>{result.confidence}</span>
                <span className="text-lg text-slate-500 font-mono">%</span>
              </div>
            </div>
            <div className="h-16 w-[1px] bg-white/10 hidden md:block" />
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-white text-slate-950 rounded-full font-black text-sm uppercase tracking-widest shadow-[0_10px_30px_rgba(255,255,255,0.2)] transition-shadow hover:shadow-[0_15px_40px_rgba(255,255,255,0.3)]"
              >
                {meta.button}
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-stretch">
        <div className="md:col-span-4 space-y-6 flex flex-col h-full">
          {/* Statistics Column */}
          <div className="glass-card p-8 flex flex-col bg-slate-900/40">
            <h3 className="text-xs font-black text-cyan-400 uppercase tracking-[0.3em] mb-8">Metric Distribution</h3>
            <div className="space-y-6">
              {radarData.map((d, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    <span>{d.subject}</span>
                    <span className="font-mono text-white">{Math.round(d.A)}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${d.A}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className={cn("h-full rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]", i === 0 ? "bg-cyan-500" : i === 1 ? "bg-rose-500" : "bg-indigo-500")}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* New Trend Section */}
          <div className="glass-card p-8 flex-grow bg-slate-900/40 flex flex-col">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.3em] mb-8">Emotional Trend (Hourly)</h3>
            <div className="flex-grow flex items-end justify-between gap-2 h-32">
              {trendData.map((d, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${d.intensity}%` }}
                  transition={{ delay: i * 0.05 }}
                  className="w-full rounded-t-sm"
                  style={{ backgroundColor: d.color }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-3 text-[8px] font-mono font-bold text-slate-600 uppercase tracking-widest">
              <span>09:00</span>
              <span>12:00</span>
              <span>NOW</span>
            </div>
          </div>
        </div>

        {/* Detailed Reasoning Column */}
        <div className="md:col-span-8">
          <div className="glass-card p-10 h-full flex flex-col justify-between bg-slate-900/40">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                  <Info className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold">Neural Pattern Analysis</h3>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Cognitive-Affective Logic</p>
                </div>
              </div>
              <p className="text-xl text-slate-300 leading-relaxed font-light">
                {result.analysis}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-12 border-t border-white/5 pt-8">
               <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
                <span className="text-[9px] uppercase font-black text-slate-400 tracking-tighter">Scikit-Learn ML</span>
              </div>
              <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.5)]" />
                <span className="text-[9px] uppercase font-black text-slate-400 tracking-tighter">Framer/Motion</span>
              </div>
              <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.5)]" />
                <span className="text-[9px] uppercase font-black text-slate-400 tracking-tighter">Gemini V3 Core</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
