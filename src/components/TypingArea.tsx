import { useState, useRef, KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import { TypingMetrics } from '../types';
import { Cpu, RotateCcw, Zap, Brain } from 'lucide-react';

interface TypingAreaProps {
  onComplete: (metrics: TypingMetrics) => void;
  isPredicting: boolean;
}

export default function TypingArea({ onComplete, isPredicting }: TypingAreaProps) {
  const [text, setText] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [metrics, setMetrics] = useState({
    backspaces: 0,
    delays: [] as number[],
    lastCharTime: 0,
  });

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (isPredicting) return;
    
    const now = Date.now();
    
    if (!startTime) {
      setStartTime(now);
    } else {
      const delay = now - metrics.lastCharTime;
      setMetrics(prev => ({
        ...prev,
        delays: [...prev.delays, delay],
      }));
    }

    if (e.key === 'Backspace') {
      setMetrics(prev => ({ ...prev, backspaces: prev.backspaces + 1 }));
    }

    setMetrics(prev => ({ ...prev, lastCharTime: now }));
  };

  const calculateMetrics = () => {
    if (!startTime || text.length === 0) return;

    const endTime = Date.now();
    const durationInMinutes = (endTime - startTime) / 60000;
    const words = text.trim().split(/\s+/).length;
    const wpm = Math.round(words / durationInMinutes) || 0;
    const kpm = Math.round(text.length / durationInMinutes) || 0;
    const avgDelay = metrics.delays.length > 0 
      ? Math.round(metrics.delays.reduce((a, b) => a + b, 0) / metrics.delays.length) 
      : 0;
    const emojiCount = (text.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]|\u263A|\u263B/g) || []).length;

    onComplete({
      wpm,
      kpm,
      backspaces: metrics.backspaces,
      avgDelay,
      emojiCount,
      text
    });
  };

  const reset = () => {
    setText('');
    setStartTime(null);
    setMetrics({ backspaces: 0, delays: [], lastCharTime: 0 });
  };

  return (
    <div className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
      <div className="md:col-span-8 flex flex-col gap-4">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm shadow-2xl">
          <h2 className="text-[11px] font-bold text-cyan-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Live Pattern Input
          </h2>
          <div className="relative group">
            <textarea
              ref={textareaRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isPredicting}
              autoFocus
              className="w-full h-48 bg-slate-900/40 rounded-xl border border-white/5 p-4 text-lg font-sans focus:outline-none focus:border-cyan-500/30 transition-colors resize-none placeholder:text-slate-700 italic"
              placeholder="Start typing your thoughts here... The algorithm is watching your rhythm."
            />
          </div>
          
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-6">
            <div className="flex gap-8 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">
              <div className="space-y-1">
                <span>Characters</span>
                <div className="text-white text-base font-display">{text.length}</div>
              </div>
              <div className="space-y-1">
                <span>Stability</span>
                <div className="text-cyan-400 text-base font-display">
                  {text.length > 0 ? Math.max(0, 100 - (metrics.backspaces * 5)) : 0}%
                </div>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={calculateMetrics}
              disabled={text.length < 10 || isPredicting}
              className="px-8 py-3 bg-white text-slate-950 rounded-xl font-display font-black text-sm uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] flex items-center gap-2"
            >
              {isPredicting ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                  <span>Analyzing Flow...</span>
                </>
              ) : 'Predict Mood'}
            </motion.button>
          </div>
        </div>
        
        {text.length > 0 && (
          <button 
            onClick={reset}
            className="text-[10px] text-slate-500 hover:text-slate-300 transition-colors uppercase font-bold tracking-[0.2em] flex items-center gap-1 self-center"
          >
            <RotateCcw className="w-3 h-3" />
            Reset Terminal Session
          </button>
        )}
      </div>

      <div className="md:col-span-4 flex flex-col gap-6">
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-6 text-white flex flex-col justify-between h-full shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Brain className="w-32 h-32" />
          </div>
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80 mb-8">Session Insights</h3>
          <p className="text-2xl font-bold leading-tight tracking-tight">
            {text.length < 20 
              ? "Establishing typing baseline. Continue input for higher accuracy."
              : "Stability is significantly higher than session average."}
          </p>
          <div className="flex justify-between items-end mt-12 relative z-10">
            <div className="flex flex-col">
              <span className="text-[9px] opacity-60 uppercase tracking-widest font-mono">Model Engine</span>
              <span className="text-xs font-bold uppercase tracking-tighter">LSTM-v4.2-NEURAL</span>
            </div>
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full border-2 border-indigo-700 bg-slate-200/20 backdrop-blur-sm" />
              <div className="w-8 h-8 rounded-full border-2 border-indigo-700 bg-cyan-400/20 backdrop-blur-sm" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
