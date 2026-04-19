import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Sparkles, MapPin, Brain, Code, Target, ArrowRight } from 'lucide-react';

const Onboarding = () => {
  const navigate = useNavigate();
  const { login } = useApp();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    skills: [],
    interests: [],
    location: ''
  });

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
    else {
      // Finalize profile
      navigate('/dashboard');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-2xl mx-auto py-8 px-6 min-h-[70vh] flex flex-col justify-center"
    >
      <div className="space-y-8">
        {/* Progress Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            {[1, 2, 3].map(s => (
              <div 
                key={s} 
                className={`h-2 rounded-full transition-all duration-500 ${s <= step ? 'w-16 bg-[#0D8E8E]' : 'w-8 bg-gray-100'}`} 
              />
            ))}
          </div>
          <span className="header-label">ONBOARDING • STEP {step} OF 3</span>
          <h1 className="text-3xl font-black tracking-tight text-[#131C1C] leading-tight">
            {step === 1 && "What do you bring to the community?"}
            {step === 2 && "What are you looking to learn?"}
            {step === 3 && "Where are you helping from?"}
          </h1>
        </div>

        {/* content */}
        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid md:grid-cols-2 gap-6"
              >
                <SkillSelector 
                  icon={Code} 
                  label="Frontend Dev" 
                  desc="React, Tailwind, CSS masters" 
                />
                <SkillSelector 
                  icon={Brain} 
                  label="UI Design" 
                  desc="Figma, Layout, Prototyping" 
                />
                <SkillSelector 
                  icon={Target} 
                  label="Problem Solving" 
                  desc="Logic, Math, Algorithms" 
                />
                <SkillSelector 
                  icon={Sparkles} 
                  label="Content Creation" 
                  desc="Writing, Video, Social" 
                />
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <p className="text-2xl font-bold text-gray-400 leading-relaxed max-w-2xl">
                  We'll surface requests based on these interests. You can always update these later.
                </p>
                <div className="flex flex-wrap gap-4">
                  {['React', 'Node.js', 'Pyhton', 'Web3', 'AI/ML', 'System Design'].map(tag => (
                    <button key={tag} className="px-10 py-5 bg-white border-2 border-gray-50 rounded-full text-xl font-bold hover:border-[#0D8E8E] transition-all">
                      {tag}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="bg-[#F3F0E9] p-2 rounded-[2.5rem] flex items-center shadow-inner">
                  <div className="bg-white p-6 rounded-[2rem] shadow-sm">
                    <MapPin className="text-[#0D8E8E]" size={32} />
                  </div>
                  <input 
                    placeholder="Enter your city (e.g. Karachi, Lahore)"
                    className="flex-1 bg-transparent border-none px-10 py-6 text-2xl font-bold focus:ring-0"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-50">
          <button 
            onClick={() => step > 1 && setStep(step - 1)}
            className={`text-sm font-black text-gray-300 hover:text-[#131C1C] transition-colors ${step === 1 ? 'opacity-0 pointer-events-none' : ''}`}
          >
            Go Back
          </button>
          
          <button 
            onClick={nextStep}
            className="btn-primary flex items-center gap-2 px-6 py-2.5"
          >
            {step === 3 ? "Complete Profile" : "Continue"} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const SkillSelector = ({ icon: Icon, label, desc }) => (
  <button className="bg-white border-2 border-gray-50 p-5 rounded-2xl text-left hover:border-[#0D8E8E] transition-all group shadow-sm hover:shadow-xl hover:shadow-black/5">
    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-[#0D8E8E]/10 group-hover:text-[#0D8E8E] transition-colors mb-4">
      <Icon size={20} />
    </div>
    <h3 className="text-base font-black tracking-tight text-[#131C1C] mb-1">{label}</h3>
    <p className="text-xs font-bold text-gray-400">{desc}</p>
  </button>
);

export default Onboarding;
