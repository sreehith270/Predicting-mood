import { motion } from 'motion/react';
import { 
  Brain, Code, Database, Users, 
  Terminal, BarChart3, Layers, Sparkles, Target
} from 'lucide-react';

export default function InfoSections() {
  const sections = [
    {
      title: "How It Works",
      icon: Brain,
      content: "TypeMood AI analyzes micro-patterns in your keystrokes. We look beyond 'what' you type to 'how' you type—analyzing velocity, rhythm consistency, error correction rates (backspaces), and clusters to build a digital emotional profile.",
      color: "text-cyan-400"
    },
    {
      title: "The Dataset",
      icon: Database,
      content: "Our model is trained on keystroke dynamics data featuring over 2,000 samples of typing speed (WPM), inter-key delay (ms), backspace frequency, and linguistic markers labeled with self-reported mood states.",
      color: "text-purple-400"
    },
    {
      title: "Real-world Uses",
      icon: Target,
      content: "Applications range from adaptive gaming (difficulty scaling based on frustration) to mental health monitoring and personalized smart keyboard emotional responses.",
      color: "text-emerald-400"
    }
  ];

  const team = [
    { name: "Alex Chen", role: "ML Engineer", avatar: "👨‍💻" },
    { name: "Sarah Kim", role: "UI/UX Designer", avatar: "👩‍🎨" },
    { name: "James Wilson", role: "Data Scientist", avatar: "👨‍🔬" },
    { name: "Emily Davis", role: "Project Lead", avatar: "👩‍💼" }
  ];

  return (
    <div className="space-y-16 py-20 border-t border-white/5">
      <div className="grid md:grid-cols-3 gap-8">
        {sections.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 border-white/5 hover:border-white/10 transition-colors group"
          >
            <div className={`p-3 rounded-xl bg-white/5 mb-4 inline-block`}>
              <item.icon className={`w-6 h-6 ${item.color}`} />
            </div>
            <h3 className="text-xl font-display font-bold mb-3">{item.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {item.content}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Team Section */}
      <div className="space-y-8">
        <div className="flex flex-col items-center text-center space-y-2">
          <h2 className="text-3xl font-display font-bold tracking-tight">Project Development Team</h2>
          <p className="text-slate-500 font-mono text-[10px] uppercase tracking-[0.3em]">IA Presentation / Mini Project</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 text-center border-white/5 hover:bg-white/5 transition-all group"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-slate-800 to-slate-900 mx-auto mb-4 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                {member.avatar}
              </div>
              <h4 className="font-display font-bold">{member.name}</h4>
              <p className="text-[10px] text-slate-500 uppercase font-mono tracking-widest mt-1">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="glass-card p-8 bg-gradient-to-br from-indigo-900/20 to-transparent">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-2 text-indigo-400">
              <Sparkles className="w-5 h-5" />
              <span className="text-xs font-mono uppercase tracking-[0.2em] font-bold">Project Vision</span>
            </div>
            <h2 className="text-3xl font-display font-bold tracking-tight">Pioneering Emotional Computing</h2>
            <p className="text-slate-400 leading-relaxed">
              TypeMood AI is more than a prediction tool; it's an exploration into the subtle ways our digital interactions mirror our internal states. Our mission is to humanize the interface between man and machine.
            </p>
            <div className="flex gap-4 pt-4">
              <div className="flex items-center gap-2 p-2 px-3 rounded-lg bg-white/5 text-[10px] font-bold uppercase text-slate-500 border border-white/5">
                <Terminal className="w-3 h-3" />
                V1.0.4 Stable
              </div>
              <div className="flex items-center gap-2 p-2 px-3 rounded-lg bg-white/5 text-[10px] font-bold uppercase text-slate-500 border border-white/5">
                <Users className="w-3 h-3" />
                Open Research
              </div>
            </div>
          </div>
          <div className="w-full md:w-64 aspect-square glass-card bg-slate-900 flex items-center justify-center border-indigo-500/20 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 animate-pulse" />
            <Brain className="w-24 h-24 text-indigo-400 relative z-10 group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 flex items-center justify-center opacity-30">
               <div className="w-full h-[1px] bg-indigo-500/50 absolute rotate-45" />
               <div className="w-full h-[1px] bg-indigo-500/50 absolute -rotate-45" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
