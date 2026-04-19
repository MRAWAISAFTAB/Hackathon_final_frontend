import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Bell, Sparkles, LogOut } from 'lucide-react';

const Navbar = () => {
  const { currentUser, logout, unreadCount } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const isInsideApp = currentUser || ['/dashboard', '/explore', '/create', '/messages', '/notifications', '/profile', '/ai-center', '/leaderboard', '/onboarding'].some(p => location.pathname.startsWith(p));

  const publicLinks = [
    { to: '/', label: 'Home' },
    { to: '/explore', label: 'Explore' },
    { to: '/leaderboard', label: 'Leaderboard' },
    { to: '/ai-center', label: 'AI Center' },
  ];

  const appLinks = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/explore', label: 'Explore' },
    { to: '/create-request', label: 'Create' },
    { to: '/messages', label: 'Messages' },
    { to: '/profile', label: 'Profile' },
  ];

  const links = isInsideApp ? appLinks : publicLinks;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="flex items-center justify-between px-5 md:px-8 py-4 relative z-50 border-b border-gray-50">
      {/* Brand */}
      <NavLink to="/" className="flex items-center gap-2.5 group cursor-pointer shrink-0">
        <div className="w-8 h-8 bg-[#00a884] rounded-xl flex items-center justify-center text-white shadow-lg shadow-[#00a884]/20 group-hover:scale-105 transition-transform">
          <span className="font-black text-sm">H</span>
        </div>
        <span className="font-black text-[18px] tracking-tighter text-[#1b2521] hidden sm:inline">HelpHub AI</span>
      </NavLink>

      {/* Nav Links */}
      <div className="hidden lg:flex items-center bg-[#f4f1ea]/50 p-1 rounded-full border border-gray-100/10 shadow-sm">
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `px-4 py-1.5 rounded-full text-[13px] font-black tracking-tight transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-white text-[#1b2521] shadow-md shadow-black/5'
                  : 'text-gray-400 hover:text-[#1b2521]'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>

      {/* Right CTA */}
      <div className="flex items-center gap-2 md:gap-3 shrink-0">
        {isInsideApp ? (
          <>
            <NavLink 
              to="/notifications"
              className={({ isActive }) =>
                `relative w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
                  isActive ? 'bg-[#0D8E8E] text-white border-[#0D8E8E]' : 'border-gray-100 text-gray-400 hover:text-[#131C1C] hover:bg-gray-50'
                }`
              }
            >
              <Bell size={16} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full text-[9px] font-black flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </NavLink>
            <NavLink 
              to="/ai-center"
              className="px-4 py-2 bg-[#131C1C] text-white rounded-full font-black text-[12px] tracking-wider uppercase flex items-center gap-1.5 hover:bg-[#0D8E8E] transition-all shadow-md"
            >
              <Sparkles size={13} /> AI Center
            </NavLink>
            <button
              onClick={handleLogout}
              className="w-9 h-9 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-200 transition-all"
              title="Logout"
            >
              <LogOut size={15} />
            </button>
          </>
        ) : (
          <>
            <NavLink 
              to="/auth"
              className="px-5 py-2 bg-[#00a884] text-white rounded-full font-black text-[13px] shadow-lg shadow-[#00a884]/25 hover:scale-[1.02] transition-all active:scale-[0.98]"
            >
              Join platform
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
