import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Zap, Target, Users, ArrowUpRight, Plus, Sparkles, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { currentUser, requests, fetchRequests } = useApp();
  const reputation = currentUser?.reputation || { score: 0, level: 'Newcomer', solved: 0, badges: [] };

  useEffect(() => { fetchRequests(); }, []);

  // Show user's own requests or latest 3
  const myRequests = requests.filter(r => r.author_name === currentUser?.name).slice(0, 3);
  const feedRequests = myRequests.length > 0 ? myRequests : requests.slice(0, 3);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="px-6 py-6 space-y-8"
    >
      {/* Header */}
      <section className="flex items-center justify-between">
        <div className="space-y-1">
          <span className="header-label">USER DASHBOARD</span>
          <h1 className="text-3xl font-black tracking-tight text-[#131C1C]">
            Welcome back, {currentUser?.name?.split(' ')[0] || 'Explorer'} 👋
          </h1>
          <p className="text-sm text-gray-400 font-bold">{currentUser?.role || 'Community Member'}</p>
        </div>
        <div className="flex gap-2">
          <Link to="/messages" className="px-4 py-2 bg-white border border-gray-100 rounded-full font-black text-[12px] shadow-sm hover:shadow-md transition-all">
            Open Inbox
          </Link>
          <Link to="/create-request" className="btn-primary flex items-center gap-1.5">
            <Plus size={14} /> New Request
          </Link>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatItem label="TRUST SCORE" value={reputation.score} desc="Contribution pulse" icon={Zap} color="#0D8E8E" />
        <StatItem label="SOLVED" value={reputation.solved} desc="Requests closed" icon={Target} color="#131C1C" />
        <StatItem label="ACTIVE" value={feedRequests.length} desc="Active threads" icon={Users} color="#0D8E8E" />
        <StatItem label="LEVEL" value={reputation.level?.split(' ')[0] || 'Newcomer'} desc="Community tier" icon={Sparkles} color="#FACC15" />
      </section>

      <div className="grid lg:grid-cols-[1fr,0.45fr] gap-6">
        {/* Feed */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black tracking-tight text-[#131C1C]">Your Activity</h2>
            <Link to="/explore" className="text-[11px] font-black text-[#0D8E8E] uppercase tracking-widest border-b border-[#0D8E8E] pb-0.5">
              View All
            </Link>
          </div>
          
          <div className="space-y-3">
            {feedRequests.length > 0 ? feedRequests.map(req => (
              <DashboardRequestCard key={req.id} {...req} />
            )) : (
              <div className="card-premium p-8 text-center">
                <p className="text-gray-400 font-bold text-sm">No requests yet.</p>
                <Link to="/create-request" className="mt-3 inline-block btn-primary">
                  Create your first request
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Right Panel */}
        <section className="space-y-4">
          <div className="banner-dark p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-[#0D8E8E] uppercase tracking-[0.25em]">AI INSIGHTS</span>
              <TrendingUp className="text-[#0D8E8E]" size={16} />
            </div>
            <h3 className="text-lg font-black tracking-tight leading-snug">
              React responsiveness is the #1 demand this week.
            </h3>
            <p className="text-white/30 font-bold text-sm leading-relaxed">
              Surfaced from 42 similar requests. Offering help boosts your score by +50.
            </p>
            <Link to="/explore" className="block w-full bg-white/10 hover:bg-white/20 transition-colors py-2.5 rounded-xl text-[12px] font-black tracking-widest uppercase text-center">
              Browse Feed
            </Link>
          </div>

          <div className="card-premium p-5 space-y-4">
            <h4 className="text-base font-black tracking-tight text-[#131C1C]">Suggested for you</h4>
            <div className="space-y-2">
              {requests.slice(0, 3).map(r => (
                <SuggestionItem key={r.id} id={r.id} title={r.title} location={r.location} />
              ))}
            </div>
          </div>

          {reputation.badges?.length > 0 && (
            <div className="card-premium p-5 space-y-3">
              <h4 className="text-base font-black tracking-tight text-[#131C1C]">Your Badges</h4>
              <div className="flex flex-wrap gap-2">
                {reputation.badges.map(b => (
                  <span key={b} className="px-3 py-1 bg-[#0D8E8E]/10 text-[#0D8E8E] rounded-full text-[10px] font-black uppercase tracking-wider">
                    {b}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </motion.div>
  );
};

const StatItem = ({ label, value, desc, icon: Icon, color }) => (
  <div className="card-premium p-5 space-y-3 hover:shadow-xl transition-all group">
    <div className="flex items-center justify-between">
      <span className="text-[9px] font-black text-gray-300 uppercase tracking-[0.25em]">{label}</span>
      <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}15`, color }}>
        <Icon size={16} />
      </div>
    </div>
    <div>
      <div className="text-3xl font-black tracking-tighter text-[#131C1C]">{value}</div>
      <p className="text-[11px] font-bold text-gray-400 mt-0.5">{desc}</p>
    </div>
  </div>
);

const DashboardRequestCard = ({ id, category, title, status, location }) => (
  <Link to={`/request/${id}`} className="card-premium p-4 flex items-center justify-between group hover:shadow-xl transition-all">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-[#F3F0E9] rounded-xl flex items-center justify-center text-[#0D8E8E] font-black text-sm">
        {category?.charAt(0) || 'H'}
      </div>
      <div>
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-[9px] font-black text-[#0D8E8E] uppercase tracking-wider bg-[#0D8E8E]/10 px-2 py-0.5 rounded-full">{category}</span>
        </div>
        <h4 className="text-sm font-black tracking-tight text-[#131C1C] group-hover:text-[#0D8E8E] transition-colors line-clamp-1 max-w-xs">{title}</h4>
      </div>
    </div>
    <div className="flex items-center gap-3">
      <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded-full ${status === 'Solved' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'}`}>{status}</span>
      <div className="w-8 h-8 bg-white border border-gray-100 rounded-full flex items-center justify-center text-gray-300 group-hover:bg-[#0D8E8E] group-hover:text-white group-hover:border-[#0D8E8E] transition-all">
        <ArrowUpRight size={14} />
      </div>
    </div>
  </Link>
);

const SuggestionItem = ({ id, title, location }) => (
  <Link to={`/request/${id}`} className="flex items-center justify-between p-2.5 hover:bg-gray-50 rounded-xl transition-all cursor-pointer group">
    <div className="min-w-0">
      <div className="text-[13px] font-black text-[#131C1C] group-hover:text-[#0D8E8E] transition-colors truncate">{title}</div>
      <div className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{location}</div>
    </div>
    <ArrowUpRight size={13} className="text-gray-200 group-hover:text-[#0D8E8E] transition-colors shrink-0 ml-2" />
  </Link>
);

export default Dashboard;
