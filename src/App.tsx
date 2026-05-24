/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Cpu, MessageSquare, Sparkles, ChevronRight, Github } from 'lucide-react';
import TypingArea from './components/TypingArea';
import MoodStats from './components/MoodStats';
import MoodBackground from './components/MoodBackground';
import InfoSections from './components/InfoSections';
import { TypingMetrics, PredictionResult, Mood } from './types';
import { analyzeMood } from './lib/gemini';

export default function App() {
  const [view, setView] = useState<'hero' | 'predict' | 'result'>('hero');
  const [isPredicting, setIsPredicting] = useState(false);
  const [metrics, setMetrics] = useState<TypingMetrics | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const handlePredict = async (typingMetrics: TypingMetrics) => {
    setIsPredicting(true);
    setMetrics(typingMetrics);
    
    try {
      const analysis = await analyzeMood(typingMetrics);
      setResult(analysis);
      setIsPredicting(false);
      setView('result');
    } catch (error) {
      console.error("Analysis failed:", error);
      setIsPredicting(false);
    }
  };

  const startAnalysis = () => {
    setResult(null);
    setMetrics(null);
    setView('predict');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative text-slate-100 selection:bg-cyan-500/30 selection:text-white">
      <MoodBackground mood={result?.mood || null} />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-white/5 py-4 px-6 md:px-12 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setView('hero')}
        >
          <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center neon-glow-cyan group-hover:rotate-6 transition-transform">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-gradient">TypeMood AI</h1>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-bold text-slate-400">
          <span className="text-cyan-400">Dashboard</span>
          <a href="#how-it-works" className="hover:text-white transition-colors cursor-pointer">How It Works</a>
          <a href="#research" className="hover:text-white transition-colors cursor-pointer">Research</a>
          <button 
            onClick={startAnalysis}
            className="px-6 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
          >
            Terminal
          </button>
        </nav>
      </nav>

      <main className="max-w-7xl mx-auto px-6 md:px-12">
        <AnimatePresence mode="wait">
          {view === 'hero' && (
            <motion.section
              key="hero"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="min-h-[80vh] flex flex-col items-center justify-center text-center py-20"
            >
              <div className="space-y-6 max-w-4xl">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-bold uppercase tracking-[0.2em]"
                >
                  <Sparkles className="w-4 h-4" />
                  Neural Pattern Recognition Engine
                </motion.div>
                
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-6xl md:text-8xl font-display font-extrabold tracking-tighter leading-[0.9] text-white"
                >
                  Your Words Have a <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
                    Digital Pulse
                  </span>
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed"
                >
                  TypeMood AI predicts your emotional state by extracting behavioral patterns from your typing style. Speed, rhythm, and errors reveal more than you think.
                </motion.p>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="pt-10 flex flex-wrap justify-center gap-4"
                >
                  <button
                    onClick={startAnalysis}
                    className="group relative px-8 py-4 bg-white text-slate-950 rounded-2xl font-display font-bold text-lg flex items-center gap-3 overflow-hidden transition-all hover:pr-10"
                  >
                    <span className="relative z-10">Start Prediction</span>
                    <ChevronRight className="w-5 h-5 absolute right-4 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0 -translate-x-4" />
                  </button>
                  <a
                    href="#how-it-works"
                    className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-display font-bold text-lg hover:bg-white/10 transition-all flex items-center gap-2"
                  >
                    How it Works
                  </a>
                </motion.div>
              </div>
              
              <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-12 text-slate-500 font-mono text-[10px] uppercase tracking-[0.3em]">
                <div className="flex flex-col items-center gap-3">
                  <Cpu className="w-6 h-6 text-slate-700" />
                  ML INFERENCE
                </div>
                <div className="flex flex-col items-center gap-3">
                  <MessageSquare className="w-6 h-6 text-slate-700" />
                  SENTIMENT ANALYSIS
                </div>
                <div className="flex flex-col items-center gap-3">
                  <Activity className="w-6 h-6 text-slate-700" />
                  KETSTROKE DYNAMICS
                </div>
                <div className="flex flex-col items-center gap-3 text-cyan-400">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                  AI POWERED
                </div>
              </div>
            </motion.section>
          )}

          {view === 'predict' && (
            <motion.section
              key="predict"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="py-20 flex flex-col items-center min-h-[80vh]"
            >
              <div className="text-center mb-12 space-y-4">
                <h2 className="text-4xl font-display font-bold tracking-tight">Emotional Inference Chamber</h2>
                <p className="text-slate-400 font-mono text-xs uppercase tracking-widest">Type naturally. Let the algorithm observe your flow.</p>
              </div>
              
              <TypingArea onComplete={handlePredict} isPredicting={isPredicting} />
            </motion.section>
          )}

          {view === 'result' && result && metrics && (
            <motion.section
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-20"
            >
              <div className="flex items-center justify-between mb-12">
                <button 
                  onClick={startAnalysis}
                  className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-slate-500 hover:text-cyan-400 transition-colors"
                >
                  ← New Analysis
                </button>
                <div className="text-right">
                  <h3 className="text-2xl font-display font-bold tracking-tight">Analysis Report</h3>
                  <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest">Session ID: {Math.random().toString(36).substring(7).toUpperCase()}</p>
                </div>
              </div>

              <MoodStats result={result} metrics={metrics} />
              
              <div id="how-it-works">
                <InfoSections />
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {view === 'hero' && (
          <div id="how-it-works">
            <InfoSections />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-12 bg-slate-950/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
            <Brain className="w-5 h-5 text-cyan-400" />
            <span className="font-display font-bold uppercase tracking-tighter">TypeMood AI Research</span>
          </div>
          
          <div className="flex items-center gap-8 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Documentation</a>
            <a href="#" className="hover:text-white transition-colors">Dataset</a>
            <a href="#" className="hover:text-white transition-colors">API Access</a>
            <a href="#" className="border-l border-white/10 pl-8 flex items-center gap-2 hover:text-white transition-colors">
              <Github className="w-3 h-3" />
              Source
            </a>
          </div>
          
          <p className="text-[10px] font-mono text-slate-600">
            © 2026 TYPE-MOOD COMPUTING GROUP
          </p>
        </div>
      </footer>
    </div>
  );
}

// Helper icons for footer or other usage if needed
function Activity(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
