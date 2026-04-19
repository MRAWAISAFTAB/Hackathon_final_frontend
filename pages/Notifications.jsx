import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Bell, Zap, UserCheck, MessageSquare, CheckCircle2, TrendingUp, Filter, MoreVertical } from 'lucide-react';

const iconMap = {
  match: UserCheck,
  trust: Zap,
  message: MessageSquare,
  solved: CheckCircle2,
  welcome: Bell,
  default: TrendingUp,
};

const Notifications = () => {
  const { notifications, fetchNotifications, markNotificationRead, markAllNotificationsRead } = useApp();

  useEffect(() => { fetchNotifications(); }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-3xl mx-auto py-6 px-6 space-y-6"
    >
      <section className="flex items-center justify-between">
        <div className="space-y-1">
          <span className="header-label">PLATFORM ACTIVITY</span>
          <h1 className="text-2xl font-black tracking-tight text-[#131C1C]">Stay in the loop.</h1>
        </div>
        <div className="flex gap-2">
          <button
            onClick={markAllNotificationsRead}
            className="px-4 py-2 bg-white border border-gray-100 rounded-full font-black text-[11px] uppercase tracking-widest shadow-sm hover:shadow-md transition-all"
          >
            Mark all read
          </button>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between border-b border-gray-50 pb-4">
          <h2 className="text-base font-black tracking-tight text-[#131C1C]">
            Latest Updates <span className="text-[#0D8E8E] ml-1">{notifications.filter(n => !n.read).length > 0 ? `(${notifications.filter(n => !n.read).length} unread)` : ''}</span>
          </h2>
        </div>

        {notifications.length === 0 ? (
          <div className="card-premium p-8 text-center">
            <Bell size={32} className="text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 font-bold text-sm">You're all caught up!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {notifications.map(n => (
              <NotificationItem
                key={n.id}
                {...n}
                onRead={() => markNotificationRead(n.id)}
              />
            ))}
          </div>
        )}
      </section>
    </motion.div>
  );
};

const NotificationItem = ({ id, type, title, description, read, created_at, onRead }) => {
  const Icon = iconMap[type] || iconMap.default;
  const isNew = !read;

  const timeAgo = (dt) => {
    if (!dt) return '';
    const diff = Date.now() - new Date(dt).getTime();
    const m = Math.floor(diff / 60000);
    if (m < 60) return `${m}m`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h`;
    return `${Math.floor(h / 24)}d`;
  };

  return (
    <div
      onClick={onRead}
      className={`card-premium p-4 flex items-start justify-between cursor-pointer transition-all ${
        isNew ? 'ring-2 ring-[#0D8E8E]/15 shadow-md' : 'bg-[#F3F0E9]/30 border-transparent shadow-none'
      }`}
    >
      <div className="flex gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isNew ? 'bg-[#0D8E8E]/10 text-[#0D8E8E]' : 'bg-white text-gray-300'}`}>
          <Icon size={18} />
        </div>
        <div className="space-y-0.5 py-0.5">
          <div className="flex items-center gap-2">
            <h4 className={`text-sm font-black tracking-tight ${isNew ? 'text-[#131C1C]' : 'text-gray-400'}`}>{title}</h4>
            {isNew && <div className="w-1.5 h-1.5 rounded-full bg-[#0D8E8E]" />}
          </div>
          <p className={`text-xs font-bold leading-relaxed max-w-lg ${isNew ? 'text-gray-400' : 'text-gray-300'}`}>{description}</p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-3 shrink-0 ml-4">
        <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest whitespace-nowrap">{timeAgo(created_at)} ago</span>
        <button className="text-gray-100 hover:text-gray-400 transition-colors"><MoreVertical size={15} /></button>
      </div>
    </div>
  );
};

export default Notifications;
