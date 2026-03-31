import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Bot, Send, X, Phone } from 'lucide-react';
import { cn } from '@/src/lib/utils';

type Step = 'year' | 'goal' | 'subject' | 'recommendation' | 'lead';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<Step>('year');
  const [selections, setSelections] = useState({
    year: '',
    goal: '',
    subject: ''
  });

  const handleSelection = (field: keyof typeof selections, value: string, nextStep: Step) => {
    setSelections(prev => ({ ...prev, [field]: value }));
    setStep(nextStep);
  };

  const getRecommendation = () => {
    if (selections.year === 'Year 5' && (selections.goal === 'Grammar School Entry' || selections.subject === 'Grammar')) {
      return "11+ 5-Hour Programme";
    }
    if (selections.year === 'Year 11' && selections.subject === 'Science') {
      return "GCSE Science Cycle";
    }
    return "Bespoke Mastery Plan";
  };

  const handleWhatsApp = () => {
    const message = `Hi Academy! I'm looking for a ${getRecommendation()} for my child in ${selections.year}. Their goal is ${selections.goal}.`;
    window.open(`https://wa.me/447000000000?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="fixed bottom-8 right-8 z-[70] flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="bg-white rounded-[2rem] shadow-2xl border border-outline-variant/20 w-[350px] overflow-hidden glass-panel mb-2"
          >
            {/* Header */}
            <div className="bg-primary-container p-6 text-white flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed">
                <Bot size={20} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest">Academy Concierge</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[10px] uppercase font-medium">Online Now</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="ml-auto opacity-60 hover:opacity-100">
                <X size={20} />
              </button>
            </div>

            {/* Chat Content */}
            <div className="p-6 h-[400px] overflow-y-auto space-y-4 bg-surface-container-low/30">
              {/* Step 1: Year Group */}
              <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-none text-sm text-on-surface shadow-sm border border-outline-variant/10">
                Which year group is your child in?
              </div>
              {selections.year && (
                <div className="flex justify-end">
                  <div className="bg-primary text-white px-4 py-3 rounded-2xl rounded-tr-none text-sm shadow-md">
                    {selections.year}
                  </div>
                </div>
              )}

              {step === 'year' && (
                <div className="flex flex-wrap gap-2">
                  {['Year 4', 'Year 5', 'Year 6', 'Year 10', 'Year 11'].map(y => (
                    <button
                      key={y}
                      onClick={() => handleSelection('year', y, 'goal')}
                      className="bg-white border border-outline-variant/30 px-4 py-2 rounded-full text-xs font-bold hover:bg-primary hover:text-white transition-all"
                    >
                      {y}
                    </button>
                  ))}
                </div>
              )}

              {/* Step 2: Goal */}
              {selections.year && (
                <>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white px-4 py-3 rounded-2xl rounded-tl-none text-sm text-on-surface shadow-sm border border-outline-variant/10">
                    What is their target/goal?
                  </motion.div>
                  {selections.goal && (
                    <div className="flex justify-end">
                      <div className="bg-primary text-white px-4 py-3 rounded-2xl rounded-tr-none text-sm shadow-md">
                        {selections.goal}
                      </div>
                    </div>
                  )}
                  {step === 'goal' && (
                    <div className="flex flex-col gap-2">
                      {['Grammar School Entry', 'Top SATs Score', 'GCSE Grade 9s', 'Confidence Building'].map(g => (
                        <button
                          key={g}
                          onClick={() => handleSelection('goal', g, 'subject')}
                          className="bg-white border border-outline-variant/30 px-4 py-2 rounded-xl text-xs font-bold hover:bg-primary hover:text-white transition-all text-left"
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* Step 3: Subject */}
              {selections.goal && (
                <>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white px-4 py-3 rounded-2xl rounded-tl-none text-sm text-on-surface shadow-sm border border-outline-variant/10">
                    Which subject do they struggle with most?
                  </motion.div>
                  {selections.subject && (
                    <div className="flex justify-end">
                      <div className="bg-primary text-white px-4 py-3 rounded-2xl rounded-tr-none text-sm shadow-md">
                        {selections.subject}
                      </div>
                    </div>
                  )}
                  {step === 'subject' && (
                    <div className="flex flex-wrap gap-2">
                      {['English', 'Maths', 'Science', 'Grammar', 'Logic'].map(s => (
                        <button
                          key={s}
                          onClick={() => handleSelection('subject', s, 'recommendation')}
                          className="bg-white border border-outline-variant/30 px-4 py-2 rounded-full text-xs font-bold hover:bg-primary hover:text-white transition-all"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* Recommendation */}
              {step === 'recommendation' && (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-secondary-fixed text-on-secondary-fixed p-4 rounded-2xl border border-secondary/20 shadow-lg"
                >
                  <p className="text-xs font-bold mb-3">We recommend the:</p>
                  <p className="text-lg font-black mb-4 leading-tight">{getRecommendation()}</p>
                  <button 
                    onClick={handleWhatsApp}
                    className="w-full bg-white/50 backdrop-blur py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm hover:bg-white transition-colors"
                  >
                    <Phone size={16} />
                    WhatsApp to Secure Spot
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-gradient-to-br from-primary to-primary-container text-white rounded-full shadow-2xl flex items-center justify-center group hover:scale-110 transition-transform"
      >
        {isOpen ? <X size={32} /> : <MessageSquare size={32} />}
      </button>
    </div>
  );
}
