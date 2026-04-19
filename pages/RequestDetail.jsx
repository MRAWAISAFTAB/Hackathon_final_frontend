import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Clock, MapPin, User, MessageSquare, CheckCircle2, ArrowLeft, ArrowUpRight, Share2 } from 'lucide-react';
import { requestsAPI } from '../api/client';

const RequestDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser, requests, updateRequestStatus } = useApp();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [interested, setInterested] = useState(false);

  useEffect(() => {
    const loadRequest = async () => {
      try {
        const res = await requestsAPI.getOne(id);
        setRequest(res.data);
      } catch {
        // fallback to context
        const found = requests.find(r => r.id === id);
        setRequest(found || requests[0] || null);
      } finally {
        setLoading(false);
      }
    };
    loadRequest();
  }, [id]);

  const handleSolve = async () => {
    const result = await updateRequestStatus(request.id, 'Solved');
    if (result.success) setRequest(prev => ({ ...prev, status: 'Solved' }));
  };

  const handleInterest = async () => {
    try {
      await requestsAPI.registerInterest(id);
      setInterested(true);
      setRequest(prev => ({ ...prev, helpers_interested: (prev.helpers_interested || 0) + 1 }));
    } catch (e) {
      setInterested(true);
    }
  };

  if (loading) {
    return (
      <div className="px-6 py-6 space-y-4 animate-pulse">
        <div className="h-8 bg-gray-100 rounded-xl w-1/3" />
        <div className="h-32 bg-gray-100 rounded-2xl" />
        <div className="h-48 bg-gray-100 rounded-2xl" />
      </div>
    );
  }

  if (!request) {
    return (
      <div className="px-6 py-6 text-center">
        <p className="text-gray-400 font-bold">Request not found.</p>
        <button onClick={() => navigate('/explore')} className="mt-3 btn-primary">Browse Explore</button>
      </div>
    );
  }

  const isOwner = currentUser?.name === request.author_name;
  const tags = Array.isArray(request.tags) ? request.tags : JSON.parse(request.tags || '[]');

  const timeAgo = (dt) => {
    if (!dt) return 'recently';
    const diff = Date.now() - new Date(dt).getTime();
    const m = Math.floor(diff / 60000);
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    return `${Math.floor(h / 24)}d ago`;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="px-6 py-6 space-y-6"
    >
      {/* Top Nav */}
      <section className="flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.25em] text-gray-300 hover:text-[#131C1C] transition-colors"
        >
          <ArrowLeft size={15} /> Back
        </button>
        <button className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center text-gray-300 hover:bg-gray-50 transition-all">
          <Share2 size={14} />
        </button>
      </section>

      <div className="grid lg:grid-cols-[1fr,0.35fr] gap-6">
        {/* Left */}
        <div className="space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill-active">{request.category}</span>
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${request.urgency === 'High' ? 'bg-red-50 text-red-500' : request.urgency === 'Low' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'}`}>{request.urgency}</span>
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${request.status === 'Solved' ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-400'}`}>{request.status}</span>
            </div>

            <h1 className="text-2xl font-black tracking-tight leading-tight text-[#131C1C]">
              {request.title}
            </h1>

            <div className="flex flex-wrap gap-4 text-xs font-bold text-gray-400">
              <div className="flex items-center gap-1.5"><User size={14} className="text-[#0D8E8E]" />{request.author_name}</div>
              <div className="flex items-center gap-1.5"><MapPin size={14} />{request.location}</div>
              <div className="flex items-center gap-1.5"><Clock size={14} />{timeAgo(request.created_at)}</div>
            </div>
          </div>

          <div className="card-premium p-5 space-y-4">
            <h3 className="text-base font-black tracking-tight text-[#131C1C]">Problem Description</h3>
            <p className="text-sm font-bold text-gray-400 leading-relaxed">{request.description}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-[#F3F0E9] text-[#131C1C] rounded-full text-[10px] font-black uppercase tracking-widest">#{tag}</span>
              ))}
            </div>
          </div>

          {/* Offers */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black tracking-tight text-[#131C1C]">
                Community Offers ({request.helpers_interested || 0})
              </h2>
            </div>
            
            <div className="space-y-3">
              <OfferCard name="Zaid Ahmed" score="940" text="I can help with this! Let's jump on a quick call." />
              <OfferCard name="Ali Rizwan" score="820" text="I faced a similar issue—happy to share my solution." />
            </div>

            {!isOwner && (
              <div className="card-premium p-4 bg-[#F3F0E9]/30 border-dashed border-2 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-black tracking-tight text-[#131C1C]">Can you help?</h4>
                  <p className="text-xs font-bold text-gray-400">Offering help earns +25 Trust Score.</p>
                </div>
                <button
                  onClick={handleInterest}
                  disabled={interested}
                  className={`btn-primary shrink-0 ${interested ? 'opacity-60 cursor-not-allowed' : ''}`}
                >
                  {interested ? 'Interest Sent ✓' : 'Offer Help'}
                </button>
              </div>
            )}
          </section>
        </div>

        {/* Right */}
        <aside className="space-y-4">
          {request.status === 'Open' && isOwner && (
            <button 
              onClick={handleSolve}
              className="w-full bg-[#131C1C] text-white p-5 rounded-2xl flex flex-col items-center gap-2 hover:bg-[#0D8E8E] transition-all group"
            >
              <CheckCircle2 size={28} className="text-[#0D8E8E] group-hover:text-white transition-colors" />
              <div className="text-center">
                <div className="text-sm font-black tracking-tight">Mark as Solved</div>
                <div className="text-[10px] font-bold opacity-40 uppercase tracking-widest mt-0.5">Earn +50 points</div>
              </div>
            </button>
          )}

          {request.status === 'Solved' && (
            <div className="w-full bg-green-50 text-green-600 p-5 rounded-2xl flex flex-col items-center gap-2 border border-green-100">
              <CheckCircle2 size={28} />
              <div className="text-sm font-black tracking-tight">Solved!</div>
            </div>
          )}

          <div className="card-premium p-5 space-y-4">
            <div className="space-y-2">
              <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.25em]">AI SUMMARY</h4>
              <p className="text-xs font-bold text-gray-400 leading-relaxed">
                The user is likely struggling with CSS grid column definitions. Immediate fix involves checking mobile breakpoints with responsive utilities.
              </p>
            </div>
            <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
              <div className="text-xl font-black tracking-tight text-[#131C1C]">24%</div>
              <div className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Complexity</div>
            </div>
          </div>

          <div className="banner-dark p-5 space-y-3">
            <h4 className="text-[10px] font-black text-[#0D8E8E] uppercase tracking-[0.25em]">URGENCY ALGO</h4>
            <p className="text-sm font-black tracking-tight text-white leading-snug">
              This request is trending. Predicted resolution: <span className="text-[#0D8E8E]">24 mins</span>.
            </p>
          </div>
        </aside>
      </div>
    </motion.div>
  );
};

const OfferCard = ({ name, score, text }) => (
  <div className="card-premium p-4 flex gap-4 group hover:shadow-xl transition-all">
    <div className="flex flex-col items-center gap-2 shrink-0">
      <div className="w-10 h-10 bg-[#131C1C] rounded-xl flex items-center justify-center text-white font-black text-sm">
        {name.charAt(0)}
      </div>
      <div className="bg-[#0D8E8E]/10 text-[#0D8E8E] px-2 py-0.5 rounded-full text-[9px] font-black">{score} TS</div>
    </div>
    <div className="flex-1 space-y-2">
      <h4 className="text-sm font-black tracking-tight text-[#131C1C]">{name}</h4>
      <p className="text-xs font-bold text-gray-400 leading-relaxed">{text}</p>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-1.5 text-[10px] font-black text-[#0D8E8E] uppercase tracking-wider"><MessageSquare size={12} /> Message</button>
        <button className="flex items-center gap-1.5 text-[10px] font-black text-gray-300 uppercase tracking-wider">Profile <ArrowUpRight size={12} /></button>
      </div>
    </div>
  </div>
);

export default RequestDetail;
