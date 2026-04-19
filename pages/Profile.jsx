import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { User, Target, Zap, MapPin, Clock, Award, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { currentUser } = useApp();
  const reputation = currentUser?.reputation || { score: 100, level: 'Newcomer', solved: 0, badges: [] };
  const skills = currentUser?.skills || [];
  const maxScore = 1000;
  const progressPct = Math.min((reputation.score / maxScore) * 100, 100);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.99 }}
      animate={{ opacity: 1, scale: 1 }}
      className="px-6 py-6 space-y-6"
    >
      {/* Profile Banner */}
      <section className="banner-dark !py-10 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(13,142,142,0.15)_0%,transparent_60%)]" />
        
        <div className="space-y-4 relative z-10">
          <div 
            className="w-20 h-20 rounded-2xl mx-auto flex items-center justify-center text-3xl font-black text-white shadow-2xl border-4 border-white/10"
            style={{ backgroundColor: currentUser?.avatarColor || '#0D8E8E' }}
          >
            {(currentUser?.name || 'A').charAt(0)}
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-3">
              <h1 className="text-2xl font-black tracking-tight text-white">{currentUser?.name || 'Community Member'}</h1>
              <div className="px-2.5 py-1 bg-[#0D8E8E] text-white rounded-full text-[9px] font-black uppercase tracking-widest">
                {reputation.level}
              </div>
            </div>
            <p className="text-sm text-white/30 font-bold max-w-md mx-auto">
              {currentUser?.bio || 'Community member of HelpHub AI platform.'}
            </p>
          </div>

          <div className="flex items-center justify-center gap-6">
            {currentUser?.location && (
              <div className="flex items-center gap-1.5 text-[11px] font-black text-white/40 uppercase tracking-widest">
                <MapPin size={13} className="text-[#0D8E8E]" />{currentUser.location}
              </div>
            )}
            <div className="flex items-center gap-1.5 text-[11px] font-black text-white/40 uppercase tracking-widest">
              <Clock size={13} className="text-[#0D8E8E]" />Member
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-[1fr,0.4fr] gap-6">
        {/* Left */}
        <div className="space-y-5">
          {/* Skills */}
          {skills.length > 0 && (
            <section className="card-premium p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-black tracking-tight text-[#131C1C]">Skills</h2>
                <span className="text-[11px] font-black text-[#0D8E8E] uppercase tracking-wider">{currentUser?.role}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <span key={skill} className="px-3 py-1.5 bg-[#F3F0E9] text-[#131C1C] rounded-xl text-[11px] font-black uppercase tracking-wider">{skill}</span>
                ))}
              </div>
            </section>
          )}

          {/* Skill levels */}
          <section className="card-premium p-5 space-y-4">
            <h2 className="text-base font-black tracking-tight text-[#131C1C]">Expertise</h2>
            <div className="grid md:grid-cols-2 gap-3">
              <SkillLevel label="React & Vite" level="EXPERT" percentage={94} />
              <SkillLevel label="Tailwind CSS" level="EXPERT" percentage={88} />
              <SkillLevel label="Figma Design" level="ADVANCED" percentage={76} />
              <SkillLevel label="Node.js Backend" level="INTERMEDIATE" percentage={60} />
            </div>
          </section>

          {/* Badges */}
          {reputation.badges?.length > 0 && (
            <section className="card-premium p-5 space-y-4">
              <h2 className="text-base font-black tracking-tight text-[#131C1C]">Badges</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {reputation.badges.map(badge => (
                  <BadgeItem key={badge} label={badge} />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right: Rep Panel */}
        <aside className="space-y-4">
          <div className="card-premium p-5 space-y-5">
            <span className="header-label">REPUTATION</span>
            <div className="flex items-center justify-between">
              <div className="text-4xl font-black tracking-tighter text-[#131C1C]">{reputation.score}</div>
              <div className="text-[10px] font-black text-gray-300 uppercase tracking-widest text-right">Points<br/>Overall</div>
            </div>
            <div className="h-2.5 bg-[#F3F0E9] rounded-full overflow-hidden">
              <div className="h-full bg-[#0D8E8E] shadow-md transition-all" style={{ width: `${progressPct}%` }} />
            </div>
            <p className="text-xs font-bold text-gray-400 leading-relaxed">
              You're <span className="text-[#131C1C] font-black">{maxScore - reputation.score}</span> points from max rank.
            </p>

            <div className="border-t border-gray-50 pt-4 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-xl font-black text-[#131C1C]">{reputation.solved}</div>
                <div className="text-[9px] font-black text-gray-300 uppercase tracking-widest">Solved</div>
              </div>
              <div className="space-y-0.5 text-right">
                <div className="text-xl font-black text-[#131C1C]">98%</div>
                <div className="text-[9px] font-black text-gray-300 uppercase tracking-widest">Satisfaction</div>
              </div>
            </div>
          </div>

          <div className="card-premium p-5 bg-[#F3F0E9]/50 border-dashed border-2 space-y-2">
            <h4 className="text-[ten px] font-black text-gray-300 uppercase tracking-widest text-[10px]">COMMUNITY REVIEW</h4>
            <p className="text-xs font-bold text-gray-300 leading-relaxed italic">
              "One of the most dedicated community members. Always helpful and quick to respond."
            </p>
            <span className="text-[10px] font-black text-[#0D8E8E] uppercase tracking-widest block text-right">— HelpHub AI</span>
          </div>

          <Link to="/create-request" className="block btn-primary text-center py-2.5">
            Create New Request
          </Link>
        </aside>
      </div>
    </motion.div>
  );
};

const SkillLevel = ({ label, level, percentage }) => (
  <div className="p-3 rounded-xl border border-gray-100 space-y-2 hover:border-[#0D8E8E] hover:shadow-md transition-all">
    <div className="flex items-center justify-between">
      <span className="text-[9px] font-black text-[#0D8E8E] uppercase tracking-wider">{level}</span>
      <h4 className="text-xs font-black tracking-tight text-[#131C1C]">{label}</h4>
    </div>
    <div className="h-1.5 bg-[#F3F0E9] rounded-full overflow-hidden">
      <div className="h-full bg-[#131C1C]" style={{ width: `${percentage}%` }} />
    </div>
  </div>
);

const BadgeItem = ({ label }) => (
  <div className="bg-[#F3F0E9]/50 rounded-xl p-3 flex flex-col items-center text-center space-y-1.5 border border-transparent hover:border-[#0D8E8E]/20 hover:bg-white hover:shadow-md transition-all group">
    <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-gray-300 group-hover:text-[#FACC15] transition-all shadow-sm">
      <Award size={16} />
    </div>
    <div className="text-[9px] font-black text-gray-400 uppercase tracking-wider leading-tight">{label}</div>
  </div>
);

export default Profile;
