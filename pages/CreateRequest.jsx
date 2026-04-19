import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Sparkles, ArrowRight, AlertCircle } from 'lucide-react';

const CreateRequest = () => {
  const navigate = useNavigate();
  const { addRequest, currentUser } = useApp();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Web Development',
    urgency: 'Medium',
    tags: [],
    location: currentUser?.location || 'Remote'
  });
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await addRequest(formData);
    setLoading(false);
    if (result.success) {
      navigate('/explore');
    } else {
      setError(result.error);
    }
  };

  const simulateAi = () => {
    if (!formData.title) return;
    setIsAiAnalyzing(true);
    setTimeout(() => {
      const keywords = formData.title.toLowerCase();
      let tags = ['Community', 'Help'];
      let category = 'General';
      if (keywords.includes('react') || keywords.includes('css') || keywords.includes('js') || keywords.includes('frontend')) {
        tags = ['React', 'Frontend', 'CSS']; category = 'Web Development';
      } else if (keywords.includes('figma') || keywords.includes('design') || keywords.includes('ui')) {
        tags = ['Figma', 'UI Design', 'UX']; category = 'Design';
      } else if (keywords.includes('python') || keywords.includes('data') || keywords.includes('ml')) {
        tags = ['Python', 'Data', 'ML']; category = 'Data Science';
      } else if (keywords.includes('marketing') || keywords.includes('copy') || keywords.includes('landing')) {
        tags = ['Marketing', 'Copywriting', 'Growth']; category = 'Marketing';
      }
      setFormData(prev => ({ ...prev, tags, category }));
      setIsAiAnalyzing(false);
    }, 1200);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.99 }}
      animate={{ opacity: 1, scale: 1 }}
      className="px-6 py-6"
    >
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left */}
        <div className="lg:w-64 space-y-5 shrink-0">
          <div className="space-y-1">
            <span className="header-label">REQUEST CREATION</span>
            <h1 className="text-2xl font-black tracking-tight text-[#131C1C] leading-tight">
              What do you need help with?
            </h1>
            <p className="text-sm text-gray-400 font-bold leading-relaxed">
              AI will analyze your description to suggest categories and tags.
            </p>
          </div>

          <div className="banner-dark p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-[#0D8E8E] uppercase tracking-[0.25em]">AI ASSIST</span>
              <Sparkles className="text-[#0D8E8E]" size={16} />
            </div>
            <div className={`p-4 rounded-xl border-2 transition-all duration-500 ${isAiAnalyzing ? 'bg-[#0D8E8E]/10 border-[#0D8E8E] animate-pulse' : 'bg-white/5 border-white/5'}`}>
              <p className="text-sm font-bold text-white/50 italic">
                {isAiAnalyzing ? "Analyzing..." : "Fill in a title to see AI suggestions."}
              </p>
            </div>
            {formData.tags.length > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">SUGGESTED TAGS</span>
                <div className="flex flex-wrap gap-1.5">
                  {formData.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 bg-[#0D8E8E] text-white rounded-full text-[10px] font-black uppercase tracking-wider">{tag}</span>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Right - Form */}
        <div className="flex-1">
          <form onSubmit={handleSubmit} className="card-premium p-6 space-y-5">
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm font-bold border border-red-100">
                <AlertCircle size={15} className="shrink-0" /> {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[11px] font-black uppercase tracking-[0.25em] text-gray-300">REQUEST TITLE</label>
              <input 
                required
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                onBlur={simulateAi}
                placeholder="Briefly summarize your problem..."
                className="w-full bg-[#F3F0E9] border-none rounded-xl px-4 py-3 text-base font-black placeholder:text-gray-200 focus:ring-2 ring-[#0D8E8E]/15 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-black uppercase tracking-[0.25em] text-gray-300">DETAILED DESCRIPTION</label>
              <textarea
                required
                rows={5}
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Explain the context. What have you tried so far?"
                className="w-full bg-[#F3F0E9] border-none rounded-xl px-4 py-3 text-sm font-bold placeholder:text-gray-200 focus:ring-2 ring-[#0D8E8E]/15 outline-none resize-none"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-black uppercase tracking-[0.25em] text-gray-300">CATEGORY</label>
                <select
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-[#F3F0E9] border-none rounded-xl px-4 py-3 text-sm font-bold cursor-pointer outline-none"
                >
                  <option>Web Development</option>
                  <option>Design</option>
                  <option>Marketing</option>
                  <option>Data Science</option>
                  <option>General</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-black uppercase tracking-[0.25em] text-gray-300">LOCATION</label>
                <input
                  value={formData.location}
                  onChange={e => setFormData({ ...formData, location: e.target.value })}
                  placeholder="City or Remote"
                  className="w-full bg-[#F3F0E9] border-none rounded-xl px-4 py-3 text-sm font-bold placeholder:text-gray-200 focus:ring-2 ring-[#0D8E8E]/15 outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-black uppercase tracking-[0.25em] text-gray-300">URGENCY</label>
                <div className="flex gap-2">
                  {['High', 'Med', 'Low'].map((u, i) => {
                    const full = ['High', 'Medium', 'Low'][i];
                    return (
                      <button
                        key={full}
                        type="button"
                        onClick={() => setFormData({ ...formData, urgency: full })}
                        className={`flex-1 py-3 rounded-xl text-[11px] font-black uppercase tracking-wider border-2 transition-all ${formData.urgency === full ? 'bg-[#131C1C] border-[#131C1C] text-white shadow-md' : 'bg-white border-gray-100 text-gray-300 hover:border-[#0D8E8E] hover:text-[#0D8E8E]'}`}
                      >
                        {u}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-300 text-[11px] font-bold">
                <AlertCircle size={14} />
                Public visibility · ~12 min avg response
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-[#0D8E8E] text-white px-6 py-2.5 rounded-full font-black text-[13px] flex items-center gap-2 hover:bg-[#0a7a7a] transition-all shadow-lg disabled:opacity-60"
              >
                {loading ? 'Submitting...' : <>Submit Request <ArrowRight size={16} /></>}
              </button>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

export default CreateRequest;
