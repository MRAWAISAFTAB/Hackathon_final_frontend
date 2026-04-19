import React from 'react';
import { motion } from 'framer-motion';
import { Zap, TrendingUp, Brain, ShieldCheck, PieChart, Activity, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const AICenter = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.99 }}
      animate={{ opacity: 1, scale: 1 }}
      className="px-6 py-6 space-y-6"
    >
      {/* Hero */}
      <section className="banner-dark !py-10 space-y-5 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#0D8E8E]/10 rounded-full blur-3xl" />
        
        <div className="space-y-3 relative z-10">
          <span className="text-[10px] font-black text-[#0D8E8E] uppercase tracking-[0.25em] block">INTELLIGENCE CENTER</span>
          <h1 className="text-3xl font-black tracking-tighter leading-tight text-white">
            Community Pulse &<br />AI Insights
          </h1>
          <p className="text-sm text-white/30 font-bold max-w-lg mx-auto leading-relaxed">
            Real-time monitoring of community help patterns, mentor distribution, and intelligence-driven matching.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 relative z-10">
          <PulseStat icon={Zap} label="UPTIME" value="99.9%" />
          <PulseStat icon={Brain} label="ACCURACY" value="94.2%" />
          <PulseStat icon={Activity} label="LIVE REQUESTS" value="742" />
        </div>
      </section>

      {/* Feature Cards */}
      <div className="grid lg:grid-cols-3 gap-4">
        <AICard icon={TrendingUp} title="Trend Detection" desc="AI identifies surging topics and knowledge gaps to suggest mentor focus areas." />
        <AICard icon={ShieldCheck} title="Trust Verification" desc="Automated validation of solved requests ensures leaderboard integrity." />
        <AICard icon={PieChart} title="Skill Distribution" desc="Visual mapping of available vs. needed skills to balance the ecosystem." />
      </div>

      {/* Intelligence Section */}
      <section className="grid lg:grid-cols-[1.1fr,0.9fr] gap-6 py-4 border-t border-gray-50">
        <div className="space-y-5">
          <div className="space-y-2">
            <span className="header-label">PLATFORM INTELLIGENCE</span>
            <h2 className="text-2xl font-black tracking-tight text-[#131C1C]">Hyper-personalized<br />mentor matching</h2>
          </div>
          
          <div className="space-y-4">
            <IntelligenceItem title="Urgency Detection" text="AI auto-flags high-impact requests based on keywords and user history." />
            <IntelligenceItem title="Skill-based Routing" text="Ensures requests reach mentors with exactly the right technical stack." />
            <IntelligenceItem title="Conflict Resolution" text="Monitors messaging flows to maintain a professional community." />
          </div>
        </div>

        <div className="card-premium p-6 bg-[#131C1C] text-white relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#0D8E8E] rounded-full blur-3xl opacity-20" />
          <div className="space-y-4 relative z-10">
            <Sparkles className="text-[#0D8E8E]" size={28} />
            <h3 className="text-xl font-black tracking-tight leading-tight">
              Your profile matches <span className="text-[#0D8E8E]">42% faster</span> than the community average.
            </h3>
            <p className="text-sm font-bold text-white/30 leading-relaxed">
              Due to your high trust score and specific tags like 'Tailwind 4.0' and 'React 19'.
            </p>
          </div>
          <Link to="/explore" className="block btn-primary w-full text-center mt-6 py-2.5">View Analytics</Link>
        </div>
      </section>
    </motion.div>
  );
};

const PulseStat = ({ icon: Icon, label, value }) => (
  <div className="bg-white/5 border border-white/10 px-5 py-4 rounded-2xl space-y-1.5 backdrop-blur-xl">
    <div className="flex items-center gap-2 text-white/30">
      <Icon size={14} />
      <span className="text-[9px] font-black uppercase tracking-widest">{label}</span>
    </div>
    <div className="text-2xl font-black text-[#0D8E8E]">{value}</div>
  </div>
);

const AICard = ({ icon: Icon, title, desc }) => (
  <div className="card-premium p-5 space-y-4 group hover:bg-[#0D8E8E] transition-all duration-500 cursor-default">
    <div className="w-10 h-10 bg-[#F3F0E9] rounded-xl flex items-center justify-center text-[#131C1C] group-hover:bg-white group-hover:text-[#0D8E8E] transition-all">
      <Icon size={20} />
    </div>
    <div className="space-y-1.5">
      <h3 className="text-base font-black tracking-tight text-[#131C1C] group-hover:text-white transition-colors">{title}</h3>
      <p className="text-xs font-bold text-gray-400 leading-relaxed group-hover:text-white/60 transition-colors">{desc}</p>
    </div>
  </div>
);

const IntelligenceItem = ({ title, text }) => (
  <div className="flex gap-4 group">
    <div className="w-1 h-12 bg-gray-100 group-hover:bg-[#0D8E8E] transition-colors rounded-full shrink-0 mt-1" />
    <div className="space-y-0.5">
      <h4 className="text-sm font-black tracking-tight text-[#131C1C]">{title}</h4>
      <p className="text-xs font-bold text-gray-400 leading-relaxed group-hover:text-[#131C1C] transition-colors">{text}</p>
    </div>
  </div>
);

export default AICenter;
