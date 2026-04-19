import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Search, Send, MoreHorizontal, Paperclip, Phone, Video } from 'lucide-react';
import { messagesAPI } from '../api/client';

const Messages = () => {
  const { messages, fetchMessages, currentUser } = useApp();
  const [activeChat, setActiveChat] = useState(null);
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'Sara Noor', sender_id: 2, content: "Hey! I saw your request about the responsive portfolio layout.", side: 'left' },
    { id: 2, sender: 'Sara Noor', sender_id: 2, content: "I can definitely help with that. Are you free for a quick call?", side: 'left' },
    { id: 3, sender: 'Me', sender_id: 1, content: "Yes! That would be amazing. I'm struggling with the grid columns on mobile.", side: 'right' },
    { id: 4, sender: 'Sara Noor', sender_id: 2, content: "No problem. We can fix that in 5 minutes using Tailwind's grid-cols utility.", side: 'left' },
  ]);
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef(null);

  // Build conversation list from API messages + static demo
  const staticChats = [
    { id: 0, name: 'Zaid Ahmed', lastMsg: 'Hey! I can help with your React migration issue.', time: 'Now', unread: 1 },
    { id: 1, name: 'Sara Noor', lastMsg: 'Thank you for the Figma feedback!', time: '5m', unread: 0 },
    { id: 2, name: 'Ali Rizwan', lastMsg: 'Code looks perfect now!', time: '1h', unread: 0 },
  ];

  const chats = staticChats.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const activeChatData = chats[activeChat ?? 0];

  useEffect(() => {
    if (activeChat === null) setActiveChat(0);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setChatMessages(prev => [...prev, {
      id: Date.now(),
      sender: 'Me',
      content: message.trim(),
      side: 'right'
    }]);
    setMessage('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex h-[calc(100vh-130px)] min-h-[500px]"
    >
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-50 flex flex-col bg-[#F3F0E9]/30 shrink-0">
        <div className="p-4 space-y-3 border-b border-gray-50">
          <div className="flex items-center justify-between">
            <h1 className="text-base font-black tracking-tight text-[#131C1C]">Messages</h1>
            <button className="w-7 h-7 bg-white border border-gray-100 rounded-full flex items-center justify-center text-gray-300 hover:text-gray-500 transition-all">
              <MoreHorizontal size={14} />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={14} />
            <input 
              placeholder="Search..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-100 rounded-xl pl-8 pr-3 py-2 text-xs font-bold placeholder:text-gray-200 focus:ring-2 ring-[#0D8E8E]/15 outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar p-2 space-y-1">
          {chats.map((chat, idx) => (
            <button 
              key={chat.id}
              onClick={() => setActiveChat(idx)}
              className={`w-full p-3 rounded-xl flex items-center gap-2.5 transition-all text-left ${activeChat === idx ? 'bg-[#131C1C] text-white shadow-lg' : 'hover:bg-white hover:shadow-md'}`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs shrink-0 ${activeChat === idx ? 'bg-[#0D8E8E] text-white' : 'bg-[#F3F0E9] text-[#131C1C]'}`}>
                {chat.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-tight truncate">{chat.name}</span>
                  <span className={`text-[9px] font-black uppercase tracking-wider shrink-0 ml-1 ${activeChat === idx ? 'text-white/40' : 'text-gray-300'}`}>{chat.time}</span>
                </div>
                <p className={`text-[10px] font-bold line-clamp-1 ${activeChat === idx ? 'text-white/50' : 'text-gray-400'}`}>{chat.lastMsg}</p>
              </div>
              {chat.unread > 0 && activeChat !== idx && (
                <div className="w-4 h-4 bg-[#0D8E8E] rounded-full flex items-center justify-center text-[8px] font-black text-white shrink-0">{chat.unread}</div>
              )}
            </button>
          ))}
        </div>
      </aside>

      {/* Chat */}
      <main className="flex-1 flex flex-col bg-white min-w-0">
        {/* Header */}
        <header className="px-5 py-3 border-b border-gray-50 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#F3F0E9] rounded-xl flex items-center justify-center text-[#131C1C] font-black text-sm">
              {activeChatData?.name?.charAt(0) || '?'}
            </div>
            <div>
              <h2 className="text-sm font-black tracking-tight text-[#131C1C]">{activeChatData?.name}</h2>
              <div className="flex items-center gap-1.5 text-[10px] font-black text-[#0D8E8E] uppercase tracking-wider">
                <div className="w-1.5 h-1.5 rounded-full bg-[#0D8E8E]" /> Online
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="w-8 h-8 border border-gray-100 rounded-full flex items-center justify-center text-gray-300 hover:bg-gray-50 transition-all"><Phone size={14} /></button>
            <button className="w-8 h-8 border border-gray-100 rounded-full flex items-center justify-center text-gray-300 hover:bg-gray-50 transition-all"><Video size={14} /></button>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3 no-scrollbar bg-[radial-gradient(#F3F0E9_1px,transparent_1px)] bg-[size:30px_30px]">
          <div className="text-center">
            <span className="px-3 py-1 bg-white border border-gray-50 text-[9px] font-black text-gray-300 uppercase tracking-widest rounded-full">Today</span>
          </div>
          {chatMessages.map(msg => (
            <ChatBubble key={msg.id} text={msg.content} side={msg.side} />
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <footer className="p-4 border-t border-gray-50 bg-white shrink-0">
          <form onSubmit={handleSend} className="bg-[#F3F0E9] rounded-2xl p-2 flex items-center gap-2 border-2 border-transparent focus-within:border-[#0D8E8E]/30 transition-all">
            <button type="button" className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-gray-300 hover:text-[#0D8E8E] transition-colors">
              <Paperclip size={14} />
            </button>
            <input 
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 bg-transparent border-none text-sm font-bold px-2 focus:ring-0 outline-none"
            />
            <button type="submit" className="w-8 h-8 bg-[#131C1C] text-white rounded-xl flex items-center justify-center hover:bg-[#0D8E8E] transition-all">
              <Send size={14} />
            </button>
          </form>
        </footer>
      </main>
    </motion.div>
  );
};

const ChatBubble = ({ text, side }) => (
  <div className={`flex ${side === 'right' ? 'justify-end' : 'justify-start'}`}>
    <div className={`max-w-xs px-4 py-2.5 font-bold text-sm leading-relaxed shadow-sm ${side === 'right' ? 'bg-[#131C1C] text-white rounded-2xl rounded-br-sm' : 'bg-white text-[#131C1C] border border-gray-50 rounded-2xl rounded-bl-sm'}`}>
      {text}
    </div>
  </div>
);

export default Messages;
