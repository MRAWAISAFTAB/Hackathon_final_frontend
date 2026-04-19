import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Search, SlidersHorizontal, Clock, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { requestsAPI } from '../api/client';

const Explore = () => {
  const { currentUser } = useApp();
  const [requests, setRequests] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeStatus, setActiveStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest');

  const loadRequests = async () => {
    setLoading(true);
    try {
      const params = {};
      if (activeFilter !== 'All') params.category = activeFilter;
      if (activeStatus !== 'All') params.status = activeStatus;
      if (searchQuery) params.search = searchQuery;
      const res = await requestsAPI.getAll(params);
      setRequests(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadRequests(); }, [activeFilter, activeStatus]);

  const handleSearch = (e) => {
    e.preventDefault();
    loadRequests();
  };

  // Client-side sort
  const sorted = [...requests].sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.created_at) - new Date(a.created_at);
    if (sortBy === 'urgency') {
      const o = { High: 0, Medium: 1, Low: 2 };
      return (o[a.urgency] ?? 1) - (o[b.urgency] ?? 1);
    }
    if (sortBy === 'interest') return (b.helpers_interested || 0) - (a.helpers_interested || 0);
    return 0;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="px-6 py-6 space-y-6"
    >
      {/* Header */}
      <section className="banner-dark !py-8 space-y-4">
        <div className="max-w-2xl space-y-2">
          <span className="text-[10px] font-black text-[#0D8E8E] uppercase tracking-[0.25em]">EXPLORE / FEED</span>
          <h1 className="text-2xl font-black tracking-tight">
            Browse help requests across the community.
          </h1>
          <p className="text-sm text-white/30 font-bold leading-relaxed">
            Filter by category, urgency, and status to find requests matching your expertise.
          </p>
        </div>
      </section>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-md border border-gray-50 p-3 flex items-center gap-3">
        <div className="flex-1 flex items-center gap-3 px-2">
          <Search className="text-gray-300 shrink-0" size={18} />
          <input 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search 4,200+ help requests..."
            className="w-full border-none bg-transparent text-sm font-bold placeholder:text-gray-200 focus:ring-0 outline-none"
          />
        </div>
        <button type="submit" className="btn-primary">Search</button>
      </form>

      {/* Filters + Content */}
      <div className="grid lg:grid-cols-[220px,1fr] gap-6">
        {/* Sidebar */}
        <aside className="space-y-5">
          <div className="space-y-2">
            <span className="header-label">FILTERS</span>
            <h2 className="text-lg font-black tracking-tight text-[#131C1C]">Refine</h2>
          </div>

          <FilterGroup 
            title="Categories" 
            options={['All', 'Web Development', 'Design', 'Marketing', 'Data Science']} 
            active={activeFilter}
            setActive={setActiveFilter}
          />
          
          <FilterGroup 
            title="Status" 
            options={['All', 'Open', 'Solved']} 
            active={activeStatus}
            setActive={setActiveStatus}
          />

          <div className="p-4 bg-gray-50/80 rounded-2xl border border-dashed border-gray-100 space-y-2">
            <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.25em]">PRO TIP</h4>
            <p className="text-xs font-bold text-gray-400 leading-relaxed">
              Helpers who solve High urgency requests earn 2× more trust points.
            </p>
          </div>
        </aside>

        {/* Main Feed */}
        <main className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-gray-400">
              {loading ? 'Loading...' : <><span className="text-[#131C1C]">{sorted.length}</span> results</>}
            </h3>
            <select 
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-transparent border-none text-[11px] font-black uppercase tracking-widest text-[#0D8E8E] cursor-pointer focus:ring-0 outline-none"
            >
              <option value="newest">Most Recent</option>
              <option value="urgency">Highest Urgency</option>
              <option value="interest">Most Interested</option>
            </select>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1,2,3].map(i => (
                <div key={i} className="card-premium p-5 animate-pulse h-28 bg-gray-50" />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {sorted.map(req => <RequestListItem key={req.id} {...req} />)}
              {sorted.length === 0 && (
                <div className="card-premium p-8 text-center">
                  <p className="text-gray-400 font-bold">No requests found. Try adjusting filters.</p>
                </div>
              )}
            </div>
          )}

          {!loading && sorted.length > 0 && (
            <div className="pt-4 flex justify-center">
              <button 
                onClick={loadRequests}
                className="px-8 py-2.5 bg-white border border-gray-100 rounded-full font-black text-sm shadow-sm hover:shadow-md transition-all"
              >
                Refresh Feed
              </button>
            </div>
          )}
        </main>
      </div>
    </motion.div>
  );
};

const FilterGroup = ({ title, options, active, setActive }) => (
  <div className="space-y-2">
    <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{title}</h4>
    <div className="flex flex-wrap gap-1.5">
      {options.map(opt => (
        <button 
          key={opt}
          onClick={() => setActive && setActive(opt)}
          className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all border ${active === opt ? 'bg-[#131C1C] text-white border-[#131C1C] shadow-md' : 'bg-white text-gray-400 border-gray-100 hover:border-[#0D8E8E] hover:text-[#0D8E8E]'}`}
        >
          {opt}
        </button>
      ))}
    </div>
  </div>
);

const RequestListItem = ({ id, category, urgency, status, title, description, author_name, location, tags = [], helpers_interested }) => (
  <Link to={`/request/${id}`} className="card-premium p-5 flex flex-col md:flex-row gap-5 hover:shadow-xl transition-all group">
    <div className="flex-1 space-y-3">
      <div className="flex flex-wrap gap-2">
        <span className="pill-active">{category}</span>
        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${urgency === 'High' ? 'bg-red-50 text-red-500' : urgency === 'Low' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'}`}>{urgency}</span>
        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${status === 'Solved' ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-400'}`}>{status}</span>
      </div>

      <div className="space-y-1">
        <h4 className="text-base font-black tracking-tight text-[#131C1C] group-hover:text-[#0D8E8E] transition-colors line-clamp-2">{title}</h4>
        <p className="text-sm text-gray-400 font-bold leading-relaxed line-clamp-2">{description}</p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(Array.isArray(tags) ? tags : []).map(tag => (
          <span key={tag} className="px-2.5 py-1 bg-[#F3F0E9] text-gray-400 rounded-full text-[10px] font-extrabold uppercase tracking-wider">{tag}</span>
        ))}
      </div>
    </div>

    <div className="md:w-48 border-t md:border-t-0 md:border-l border-gray-50 pt-4 md:pt-0 md:pl-5 flex flex-col justify-between items-start gap-3">
      <div className="space-y-2 w-full">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#131C1C] rounded-full flex items-center justify-center text-white font-black text-xs">
            {(author_name || 'A').charAt(0)}
          </div>
          <div>
            <div className="text-sm font-black text-[#131C1C]">{author_name}</div>
            <div className="text-[10px] font-black text-gray-300 uppercase tracking-wider">{location}</div>
          </div>
        </div>
        {helpers_interested > 0 && (
          <div className="text-[10px] font-black text-[#0D8E8E] uppercase tracking-wider">
            {helpers_interested} helper{helpers_interested !== 1 ? 's' : ''} interested
          </div>
        )}
      </div>

      <button className="w-full bg-[#131C1C] text-white py-2.5 rounded-xl font-black text-[11px] uppercase tracking-wider flex items-center justify-center gap-2 group-hover:bg-[#0D8E8E] transition-colors">
        View Detail <ArrowUpRight size={13} />
      </button>
    </div>
  </Link>
);

export default Explore;
