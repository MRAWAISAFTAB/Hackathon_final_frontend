import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Crown, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';

const leaderboardData = [
  { rank: 1, name: 'Ayesha Khan', solved: 34, score: 1680, isGold: true },
  { rank: 2, name: 'Zaid Ahmed', solved: 22, score: 1240 },
  { rank: 3, name: 'Sara Noor', solved: 18, score: 940 },
  { rank: 4, name: 'Ali Rizwan', solved: 14, score: 820 },
  { rank: 5, name: 'Fatima Zahra', solved: 11, score: 740 },
  { rank: 6, name: 'Hamza Bin Tariq', solved: 9, score: 690 },
  { rank: 7, name: 'Mehak Malik', solved: 8, score: 620 },
  { rank: 8, name: 'Osman Javed', solved: 7, score: 580 },
];

const avatarColors = ['#0D8E8E', '#DC2626', '#7C3AED', '#16A34A', '#EA580C', '#2563EB', '#DB2777', '#0891B2'];

const Leaderboard = () => {
  const { currentUser } = useApp();
  const top3 = [leaderboardData[1], leaderboardData[0], leaderboardData[2]]; // 2,1,3 for podium
  const rest = leaderboardData.slice(3);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.99 }}
      animate={{ opacity: 1, scale: 1 }}
      className="px-6 py-6 space-y-6"
    >
      {/* Header */}
      <section className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="header-label">COMMUNITY STANDINGS</span>
          <h1 className="text-2xl font-black tracking-tight text-[#131C1C]">Top contributors.</h1>
          <p className="text-sm text-gray-400 font-bold max-w-lg leading-relaxed">
            Trust scores based on solved requests, response speed, and mentor ratings.
          </p>
        </div>
        <div className="flex gap-3">
          <div className="card-premium px-5 py-3 text-center space-y-1">
            <div className="text-[9px] font-black text-gray-300 uppercase tracking-widest">YOUR RANK</div>
            <div className="text-2xl font-black text-[#131C1C]">#12</div>
          </div>
          <div className="px-5 py-3 text-center space-y-1 bg-[#131C1C] text-white rounded-2xl shadow-lg">
            <div className="text-[9px] font-black text-[#0D8E8E] uppercase tracking-widest">TOTAL</div>
            <div className="text-2xl font-black">384</div>
          </div>
        </div>
      </section>

      {/* Podium: Top 3 */}
      <section className="grid md:grid-cols-3 gap-4">
        {top3.map((p, i) => (
          <PodiumCard key={p.rank} {...p} avatarColor={avatarColors[p.rank - 1]} />
        ))}
      </section>

      {/* Full List */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-gray-50 pb-3">
          <h2 className="text-base font-black tracking-tight text-[#131C1C]">Ranking Roster</h2>
          <div className="flex gap-6 text-[10px] font-black uppercase tracking-widest text-gray-300">
            <span>Solved</span>
            <span>Trust Score</span>
          </div>
        </div>

        <div className="space-y-2">
          {rest.map((item, i) => (
            <RankListItem key={item.rank} {...item} avatarColor={avatarColors[item.rank - 1]} isCurrentUser={currentUser?.name === item.name} />
          ))}
        </div>

        <div className="pt-2 flex justify-center">
          <button className="px-8 py-2.5 bg-white border border-gray-100 rounded-full font-black text-sm shadow-sm hover:shadow-md transition-all uppercase tracking-widest">
            Load more
          </button>
        </div>
      </section>
    </motion.div>
  );
};

const PodiumCard = ({ rank, name, score, solved, isGold, avatarColor }) => (
  <div className={`card-premium p-5 text-center space-y-4 flex flex-col items-center relative transition-all duration-300 hover:-translate-y-1 ${isGold ? 'scale-[1.02] ring-2 ring-[#FACC15]/30' : ''}`}>
    {isGold && <Crown className="text-[#FACC15] absolute -top-4 left-1/2 -translate-x-1/2" size={28} />}
    
    <div 
      className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black text-white mt-2"
      style={{ backgroundColor: isGold ? '#FACC15' : (avatarColor || '#131C1C'), color: isGold ? '#131C1C' : 'white' }}
    >
      {name.charAt(0)}
    </div>

    <div className="space-y-1">
      <div className={`text-[10px] font-black uppercase tracking-widest ${isGold ? 'text-[#FACC15]' : 'text-[#0D8E8E]'}`}>RANK #{rank}</div>
      <h3 className="text-base font-black tracking-tight text-[#131C1C]">{name}</h3>
    </div>

    <div className="grid grid-cols-2 w-full gap-3 border-t border-gray-50 pt-3 mt-auto">
      <div className="space-y-0.5">
        <div className="text-[9px] font-black text-gray-300 uppercase tracking-widest">TRUST</div>
        <div className="text-lg font-black text-[#131C1C]">{score}</div>
      </div>
      <div className="space-y-0.5">
        <div className="text-[9px] font-black text-gray-300 uppercase tracking-widest">SOLVED</div>
        <div className="text-lg font-black text-[#131C1C]">{solved}</div>
      </div>
    </div>
  </div>
);

const RankListItem = ({ rank, name, solved, score, avatarColor, isCurrentUser }) => (
  <div className={`card-premium p-3 flex items-center justify-between group hover:shadow-xl transition-all ${isCurrentUser ? 'ring-2 ring-[#0D8E8E]/20' : ''}`}>
    <div className="flex items-center gap-3">
      <div className="text-base font-black text-gray-200 w-8 text-center group-hover:text-[#0D8E8E] transition-colors">#{rank}</div>
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center font-black text-sm text-white" style={{ backgroundColor: avatarColor || '#131C1C' }}>
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="text-sm font-black tracking-tight text-[#131C1C]">{name}</h4>
          {isCurrentUser && <span className="text-[9px] text-[#0D8E8E] font-black uppercase tracking-wider">You</span>}
        </div>
      </div>
    </div>
    <div className="flex items-center gap-6">
      <span className="text-xs font-bold text-gray-400 w-16 text-right">{solved} solved</span>
      <span className="text-sm font-black text-[#0D8E8E] w-16 text-right">{score} TS</span>
      <div className="w-7 h-7 bg-white border border-gray-100 rounded-full flex items-center justify-center text-gray-200 group-hover:bg-[#0D8E8E] group-hover:text-white transition-all">
        <TrendingUp size={13} />
      </div>
    </div>
  </div>
);

export default Leaderboard;
