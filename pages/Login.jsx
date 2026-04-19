import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowRight, UserCheck, Eye, EyeOff, AlertCircle } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const { login, register } = useApp();
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Both'
  });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Quick demo login
  const demoUsers = [
    { name: 'Ayesha Khan', email: 'ayesha@helphub.ai', password: 'password123' },
    { name: 'Sara Noor', email: 'sara@helphub.ai', password: 'password123' },
    { name: 'Zaid Ahmed', email: 'zaid@helphub.ai', password: 'password123' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    let result;
    if (isRegister) {
      result = await register(formData.name, formData.email, formData.password, formData.role);
    } else {
      result = await login(formData.email, formData.password);
    }

    setLoading(false);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
  };

  const handleDemoLogin = async (demo) => {
    setError('');
    setLoading(true);
    const result = await login(demo.email, demo.password);
    setLoading(false);
    if (result.success) navigate('/dashboard');
    else setError(result.error);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="auth-split-layout"
    >
      {/* Left: Branding Panel */}
      <div className="auth-side-panel">
        <div className="max-w-sm space-y-8 relative z-10">
          <div className="space-y-3">
            <span className="text-[11px] font-black text-[#0D8E8E] uppercase tracking-[0.3em] block">COMMUNITY ACCESS</span>
            <h1 className="text-4xl font-black tracking-tighter leading-[1.05]">
              Enter the support<br />network.
            </h1>
            <p className="text-sm text-white/50 font-bold leading-relaxed">
              Real backend powered by Node.js + SQLite. JWT auth, persistent data, full API.
            </p>
          </div>

          {/* Demo Users */}
          <div className="space-y-3">
            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">QUICK DEMO LOGIN</span>
            <div className="space-y-2">
              {demoUsers.map(u => (
                <button
                  key={u.email}
                  onClick={() => handleDemoLogin(u)}
                  disabled={loading}
                  className="w-full flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-left"
                >
                  <div className="w-8 h-8 bg-[#0D8E8E]/20 rounded-lg flex items-center justify-center text-[#0D8E8E] font-black text-xs">
                    {u.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-black text-white">{u.name}</div>
                    <div className="text-[10px] text-white/40 font-bold">{u.email}</div>
                  </div>
                  <ArrowRight size={14} className="ml-auto text-white/30" />
                </button>
              ))}
            </div>
          </div>

          <ul className="space-y-2">
            {['JWT auth + bcrypt passwords', 'SQLite persistent database', 'Protected routes + real API'].map(item => (
              <li key={item} className="flex items-center gap-3 text-white/60 font-bold text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-[#0D8E8E] shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#0D8E8E]/10 rounded-full blur-[80px]" />
      </div>

      {/* Right: Form Panel */}
      <div className="auth-form-panel">
        <div className="max-w-sm w-full mx-auto space-y-6">
          <div className="space-y-1">
            <span className="header-label">{isRegister ? 'CREATE ACCOUNT' : 'SIGN IN'}</span>
            <h2 className="text-3xl font-black tracking-tighter text-[#131C1C]">
              {isRegister ? 'Join the community' : 'Welcome back'}
            </h2>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm font-bold border border-red-100">
              <AlertCircle size={16} className="shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-black uppercase tracking-widest text-[#131C1C]/50">Full Name</label>
                <input
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Ayesha Khan"
                  className="w-full bg-[#F3F0E9] border-none rounded-xl px-4 py-3 text-base font-bold focus:ring-2 ring-[#0D8E8E]/20 outline-none"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[11px] font-black uppercase tracking-widest text-[#131C1C]/50">Email</label>
              <input
                required
                type="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@helphub.ai"
                className="w-full bg-[#F3F0E9] border-none rounded-xl px-4 py-3 text-base font-bold focus:ring-2 ring-[#0D8E8E]/20 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-black uppercase tracking-widest text-[#131C1C]/50">Password</label>
              <div className="relative">
                <input
                  required
                  type={showPw ? 'text' : 'password'}
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full bg-[#F3F0E9] border-none rounded-xl px-4 py-3 text-base font-bold focus:ring-2 ring-[#0D8E8E]/20 outline-none pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500"
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {isRegister && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-black uppercase tracking-widest text-[#131C1C]/50">Role</label>
                <select
                  value={formData.role}
                  onChange={e => setFormData({ ...formData, role: e.target.value })}
                  className="w-full bg-[#F3F0E9] border-none rounded-xl px-4 py-3 text-base font-bold cursor-pointer outline-none"
                >
                  <option>Both</option>
                  <option>Need Help</option>
                  <option>Can Help</option>
                </select>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0D8E8E] text-white py-3 rounded-xl font-black text-[14px] flex justify-center items-center gap-2 hover:bg-[#0a7a7a] transition-all shadow-lg shadow-[#0D8E8E]/25 disabled:opacity-60"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  {isRegister ? 'Creating account...' : 'Signing in...'}
                </span>
              ) : (
                <>{isRegister ? 'Create account' : 'Sign in'} <ArrowRight size={16} /></>
              )}
            </button>
          </form>

          <p className="text-center text-gray-400 font-bold text-sm">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button 
              onClick={() => { setIsRegister(!isRegister); setError(''); }}
              className="text-[#0D8E8E] underline decoration-2 underline-offset-4"
            >
              {isRegister ? 'Sign in' : 'Create one'}
            </button>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Login;
