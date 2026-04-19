import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Plus, Target, Users, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ label, value, description }) => (
  <div className="bg-white rounded-[24px] shadow-sm border border-gray-100 p-6 md:p-8 h-full flex flex-col justify-between">
    <div>
      <div className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.15em] mb-4">{label}</div>
      <div className="text-[32px] md:text-[44px] font-extrabold text-[#131C1C] leading-none mb-4 md:mb-6">{value}</div>
    </div>
    <div className="text-gray-400 text-[12px] md:text-[13px] leading-relaxed font-medium">{description}</div>
  </div>
);

const FeatureCard = ({ title, description, icon: Icon }) => (
  <div className="bg-white p-8 md:p-10 rounded-[28px] md:rounded-[32px] border border-gray-100/50 h-full shadow-sm hover:shadow-md transition-shadow">
    <Icon className="w-6 h-6 md:w-8 md:h-8 text-[#0D8E8E] mb-6 md:mb-8" />
    <h3 className="text-base md:text-lg font-bold text-[#131C1C] mb-4">{title}</h3>
    <p className="text-gray-400 leading-relaxed text-[13px] md:text-sm font-medium">{description}</p>
  </div>
);

const RequestCard = ({ category, urgency, status, title, description, tags, user, location, helpers }) => (
  <div className="bg-white rounded-[28px] md:rounded-[32px] shadow-sm border border-gray-100 p-6 md:p-8 h-full flex flex-col justify-between">
    <div>
      <div className="flex flex-wrap gap-2 mb-6">
        <span className="px-3 py-1 bg-[#DFF1F1] text-[#0D8E8E] text-[10px] font-extrabold rounded-full uppercase tracking-wider">{category}</span>
        <span className={`px-3 py-1 ${urgency === 'High' ? 'bg-[#FFEBEE] text-[#EF4444]' : 'bg-[#FFF8E1] text-[#F9A825]'} text-[10px] font-extrabold rounded-full uppercase tracking-wider`}>{urgency}</span>
        <span className="px-3 py-1 bg-gray-100 text-gray-500 text-[10px] font-extrabold rounded-full uppercase tracking-wider">{status}</span>
      </div>
      <h3 className="text-[17px] md:text-[19px] font-extrabold text-[#131C1C] mb-3 leading-snug line-clamp-2">{title}</h3>
      <p className="text-gray-400 text-[12px] md:text-[13px] leading-relaxed font-medium mb-6 line-clamp-2">{description}</p>
      
      {tags && (
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map(tag => (
            <span key={tag} className="px-3 py-1 border border-gray-100/50 bg-[#F9F9F7] text-[#0D8E8E] text-[10px] font-bold rounded-full">{tag}</span>
          ))}
        </div>
      )}
    </div>

    <div className="flex items-center justify-between pt-6 border-t border-gray-100">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
        <div>
          <div className="text-[11px] font-bold text-[#131C1C]">{user}</div>
          <div className="text-[10px] font-medium text-gray-400">{location}</div>
        </div>
      </div>
      <button className="px-4 py-2 bg-[#F5F5F0] text-[#131C1C] text-[10px] font-bold rounded-full hover:bg-gray-100 transition-colors">
        Open details
      </button>
    </div>
  </div>
);

const LandingPage = () => {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 pt-4 md:pt-8 pb-16">
      {/* Hero Section */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 md:gap-8 items-start mb-12 md:mb-16">
        <div className="xl:col-span-7">
          <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-dark opacity-40 mb-6 md:mb-8">
            SMIT GRAND CODING NIGHT 2026
          </div>
          <h1 className="text-[40px] md:text-[56px] lg:text-[72px] font-extrabold text-[#131C1C] mb-6 md:mb-8 leading-[1.1] tracking-[-0.03em]">
            Find help faster.<br />
            Become help that<br />
            matters.
          </h1>
          <p className="text-gray-500 text-[14px] md:text-[15px] font-medium mb-8 md:mb-12 max-w-xl leading-[1.7]">
            HelpHub AI is a community-powered support network for students, mentors, creators, and builders. 
            Ask for help, offer help, track impact, and let AI surface smarter matches across the platform.
          </p>
          
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-16 md:mb-20">
            <Link to="/auth" className="btn-primary flex justify-center items-center">
              Open product demo
            </Link>
            <Link to="/create-request" className="px-7 py-3 md:px-9 md:py-4 rounded-full border border-gray-200 text-[#131C1C] text-[14px] md:text-[15px] font-extrabold hover:bg-gray-50 transition-all text-center">
              Post a request
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            <StatCard 
              label="MEMBERS" 
              value="384+" 
              description="Students, mentors, and helpers."
            />
            <StatCard 
              label="REQUESTS" 
              value="72+" 
              description="Support posts shared."
            />
            <StatCard 
              label="SOLVED" 
              value="69+" 
              description="Problems resolved."
            />
          </div>
        </div>

        {/* Right Feature Panel */}
        <div className="xl:col-span-5 h-full">
          <div className="bg-[#131C1C] rounded-[32px] md:rounded-[48px] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden h-full flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[130px] rounded-full"></div>
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center justify-between mb-8 md:mb-12">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-200 opacity-60">LIVE PRODUCT FEEL</span>
                <div className="w-9 h-9 md:w-11 md:h-11 bg-[#FACC15] rounded-full shadow-[0_0_50px_rgba(250,204,21,0.5)]"></div>
              </div>
              
              <h2 className="text-[32px] md:text-[44px] font-extrabold text-white mb-6 md:mb-8 leading-[1.15] tracking-tight">
                More than a form.<br />
                More like an ecosystem.
              </h2>
              <p className="text-gray-200 mb-10 md:mb-16 text-[13px] md:text-[14px] font-medium leading-[1.8] opacity-90">
                A polished multi-page experience inspired by product platforms, with AI summaries, trust scores, 
                contribution signals, and leaderboard momentum.
              </p>

              <div className="space-y-4">
                {[
                  { title: "AI request intelligence", desc: "Auto-categorization, urgency detection, tags, and trend snapshots." },
                  { title: "Community trust graph", desc: "Badges, helper rankings, and visible contribution history." },
                  { title: "100%", desc: "Top trust score currently active." }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white/10 backdrop-blur-md border border-white/10 rounded-[20px] md:rounded-[24px] p-5 md:p-7 transition-all hover:bg-white/20">
                    <h4 className="font-extrabold text-white text-[14px] md:text-[15px] mb-2">{item.title}</h4>
                    <p className="text-gray-200 text-[11px] md:text-[12px] font-medium leading-relaxed opacity-80">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Flow Section */}
      <div className="mb-24 md:mb-32">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div>
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#0D8E8E] mb-3">CORE FLOW</div>
            <h2 className="text-[28px] md:text-[36px] font-extrabold text-[#131C1C] tracking-tight">From struggling alone to solving together</h2>
          </div>
          <button className="px-6 py-2.5 md:px-7 md:py-3 rounded-full bg-[#F5F5F0] text-[#131C1C] text-[12px] md:text-[13px] font-extrabold flex items-center gap-2 hover:bg-gray-100 transition-all shadow-sm">
            Try onboarding AI <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          <FeatureCard 
            icon={Target}
            title="Ask for help clearly"
            description="Create structured requests with AI suggestions that attract the right people."
          />
          <FeatureCard 
            icon={Users}
            title="Discover the right people"
            description="Use the explore feed and messaging once a match happens."
          />
          <FeatureCard 
            icon={ShieldCheck}
            title="Track real contribution"
            description="Trust scores, badges, and rankings help the community recognize support."
          />
        </div>
      </div>

      {/* Featured Requests Section */}
      <div>
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div>
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#0D8E8E] mb-3">FEATURED REQUESTS</div>
            <h2 className="text-[28px] md:text-[36px] font-extrabold text-[#131C1C] tracking-tight">Community problems currently in motion</h2>
          </div>
          <Link to="/explore" className="px-6 py-2.5 md:px-7 md:py-3 rounded-full bg-[#F5F5F0] text-[#131C1C] text-[12px] md:text-[13px] font-extrabold hover:bg-gray-100 transition-all shadow-sm">
            View full feed
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
           <RequestCard 
              category="Web Development"
              urgency="High"
              status="Solved"
              title="Need help"
              description="help needed"
              user="Ayesha Khan"
              location="Karachi"
              helpers="1 helper"
           />
           <RequestCard 
              category="Web Development"
              urgency="High"
              status="Solved"
              title="Need help making my portfolio responsive before demo day"
              description="My HTML/CSS portfolio breaks on tablets and I need layout guidance."
              tags={["HTML/CSS", "Responsive"]}
              user="Sara Noor"
              location="Karachi"
              helpers="1 helper"
           />
           <RequestCard 
              category="Design"
              urgency="Medium"
              status="Open"
              title="Looking for Figma feedback on a volunteer event poster"
              description="I have a draft poster and want sharper hierarchy and CTA copy."
              tags={["Figma", "Design"]}
              user="Ayesha Khan"
              location="Lahore"
              helpers="0 helpers"
           />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;