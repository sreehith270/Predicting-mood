import { motion, AnimatePresence } from 'motion/react';
import { Mood } from '../types';

interface MoodBackgroundProps {
  mood: Mood | null;
}

const moodStyles = {
  [Mood.HAPPY]: 'from-yellow-500/20 via-orange-500/10 to-transparent',
  [Mood.SAD]: 'from-blue-600/20 via-slate-800/20 to-transparent',
  [Mood.STRESSED]: 'from-red-600/20 via-orange-900/10 to-transparent',
  [Mood.NEUTRAL]: 'from-slate-600/20 via-slate-900/10 to-transparent',
  [Mood.EXCITED]: 'from-purple-600/20 via-fuchsia-500/10 to-transparent',
};

const moodParticles = {
  [Mood.HAPPY]: 'bg-yellow-400/20',
  [Mood.SAD]: 'bg-blue-400/20',
  [Mood.STRESSED]: 'bg-rose-400/20',
  [Mood.NEUTRAL]: 'bg-slate-400/20',
  [Mood.EXCITED]: 'bg-orange-400/20',
};

export default function MoodBackground({ mood }: MoodBackgroundProps) {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-slate-950">
      <AnimatePresence mode="wait">
        <motion.div
          key={mood || 'none'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className={`absolute inset-0 bg-gradient-to-br ${mood ? moodStyles[mood] : 'from-cyan-500/10 via-slate-950 to-transparent'}`}
        />
      </AnimatePresence>
      
      {/* Dynamic Blobs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0] 
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl opacity-50"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, -40, 0],
          y: [0, 60, 0] 
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 -right-24 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl opacity-50"
      />

      {/* Mood Particles */}
      {mood && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * 100 + '%', 
                y: Math.random() * 100 + '%',
                scale: 0,
                opacity: 0 
              }}
              animate={{ 
                y: [null, '-20vh'],
                opacity: [0, 1, 0],
                scale: [0, 1, 0.5]
              }}
              transition={{ 
                duration: 5 + Math.random() * 10,
                repeat: Infinity,
                delay: Math.random() * 10
              }}
              className={`absolute w-1 h-1 rounded-full blur-[2px] ${moodParticles[mood]}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
