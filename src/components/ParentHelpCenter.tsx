import React, { useState } from 'react';
import { Search, Bot, Calendar, Clock, ArrowRight, Download, ChevronRight, MessageSquare, Mail, Phone, School, Handshake, HelpCircle, Wallet } from 'lucide-react';
import { FAQ_DATA } from '@/src/data/faq';
import { motion, AnimatePresence } from 'motion/react';

export default function ParentHelpCenter() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredFAQ = FAQ_DATA.filter(item => 
    item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="parent-help" className="max-w-7xl mx-auto px-6 pt-12 md:pt-20 pb-12">
      <div className="text-center mb-8 md:mb-12">
        <h1 className="font-headline font-black text-3xl sm:text-4xl md:text-6xl text-primary tracking-tight mb-4">Parent Help Center</h1>
        <p className="font-body text-on-surface-variant text-base md:text-lg max-w-2xl mx-auto">Find answers to administrative queries, term dates, and payment schedules instantly.</p>
      </div>

      <div className="max-w-3xl mx-auto relative mb-12 md:mb-16">
        <div className="bg-surface-container-lowest rounded-2xl md:rounded-full shadow-[0_24px_48px_rgba(25,28,30,0.08)] p-2 flex flex-col md:flex-row items-center gap-2 md:gap-4 border border-outline-variant/20">
          <div className="hidden md:block pl-6 text-primary">
            <Search size={28} />
          </div>
          <input 
            className="w-full bg-transparent border-none focus:ring-0 text-base md:text-lg py-3 md:py-4 px-4 md:px-0 placeholder:text-outline font-body" 
            placeholder="Ask anything (e.g., When is the next holiday?)" 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="editorial-gradient text-white w-full md:w-auto px-8 py-3 md:py-4 rounded-xl md:rounded-full font-headline font-bold text-xs md:text-sm tracking-wide shadow-lg">SEARCH</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          <div className="bg-surface-container-lowest rounded-[2rem] p-6 md:p-8 shadow-[0_24px_48px_rgba(25,28,30,0.04)] border border-outline-variant/10">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-secondary-fixed p-2 rounded-lg">
                <Bot className="text-on-secondary-fixed" size={20} />
              </div>
              <span className="font-headline font-extrabold text-sm uppercase tracking-widest text-primary">Instant AI Response</span>
            </div>

            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {filteredFAQ.map((item) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-4 md:p-6 bg-surface-container-low rounded-2xl border-l-4 border-secondary"
                  >
                    <h3 className="font-headline font-bold text-lg md:text-xl text-primary mb-2">{item.question}</h3>
                    <p className="text-on-surface-variant mb-4 text-sm md:text-base leading-relaxed">{item.answer}</p>
                    
                    {(item.date || item.time) && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                        {item.date && (
                          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex items-start gap-4">
                            <Calendar className="text-secondary" size={20} />
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-tighter text-outline-variant">Resumption Date</p>
                              <p className="font-headline font-bold text-primary">{item.date}</p>
                            </div>
                          </div>
                        )}
                        {item.time && (
                          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex items-start gap-4">
                            <Clock className="text-secondary" size={20} />
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-tighter text-outline-variant">Next Session</p>
                              <p className="font-headline font-bold text-primary">{item.time}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {item.category === 'Finance' && (
                      <div className="p-6 bg-primary-container text-white rounded-2xl relative overflow-hidden mt-6">
                        <div className="relative z-10">
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="font-headline font-bold text-lg">Tuition Fees & Payments</h3>
                            <span className="bg-secondary text-white text-[10px] font-black px-2 py-1 rounded">DUE SOON</span>
                          </div>
                          <p className="text-primary-fixed/80 text-sm mb-6 max-w-md">Your next installment for the 11+ Mastery course is due by the end of the month.</p>
                          <div className="flex flex-col sm:flex-row gap-4">
                            <button className="bg-secondary-fixed text-on-secondary-fixed px-6 py-3 rounded-xl font-headline font-extrabold text-sm flex items-center justify-center gap-2">
                              Pay Outstanding <ArrowRight size={16} />
                            </button>
                            <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-6 py-3 rounded-xl font-headline font-extrabold text-sm">Download Invoice</button>
                          </div>
                        </div>
                        <Wallet className="absolute -right-12 -bottom-12 opacity-10" size={160} />
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-surface-container-high rounded-[2rem] p-8">
            <h4 className="font-headline font-bold text-primary mb-6">Common Resource Links</h4>
            <ul className="space-y-4">
              {[
                { name: 'Academic Calendar', icon: Calendar },
                { name: 'Student Conduct Code', icon: School },
                { name: 'Ofsted Report 2023', icon: Handshake },
              ].map((link) => (
                <li key={link.name}>
                  <a className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl hover:translate-x-1 transition-transform" href="#">
                    <div className="flex items-center gap-3">
                      <link.icon className="text-primary" size={20} />
                      <span className="font-label font-semibold text-primary">{link.name}</span>
                    </div>
                    <ChevronRight className="text-outline" size={20} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] group shadow-xl">
            <img 
              alt="Student Success" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0jN-SIDyGxHQ9gKiqGimorXHGGwHgdGy2DrP9YHALuR1R9WOY5bu_BWrRSPRkgDuFbQUm6RZkc9p-HmHN_9Jb0pKkacyDJzyuqjdMeiiZICf5RwHpBTojq3jaPwXXa2ccnD4BUydOFjsrH1ttyaYYqwtl2v8THHg1SNQBCGB4Tvx3EsfnIoQpFrvwtGCxs2eRdGx2kgOza2Ng4qEKkZRmB4PAgbGd6SLgbZ5kYBzW4MKPvG3NVOL0I_lw9dR_ba6rjYKKc6E1HTc"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex flex-col justify-end p-8">
              <span className="text-secondary font-headline font-black text-3xl mb-2 italic">Excellence in Harrow</span>
              <p className="text-white/80 text-sm leading-snug">Our students achieve 40% higher than the national average in GCSE mathematics.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
