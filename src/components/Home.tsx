import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PlayCircle, Verified, Star, ArrowRight, CheckCircle, FlaskConical, Calculator, Quote } from 'lucide-react';
import { PROGRAM_DATA } from '@/src/data/programs';
import ProgramCard from './ProgramCard';
import AssessmentModal from './AssessmentModal';
import { Link } from 'react-router-dom';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main>
      <AssessmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold uppercase tracking-widest mb-6">
              <Verified size={14} fill="currentColor" />
              Ofsted Registered Excellence
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-headline font-extrabold text-primary tracking-tighter leading-[1.1] mb-6">
              Where <span className="text-secondary italic">Confidence</span><br/>Meets Results.
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-xl mb-10 leading-relaxed">
              Structured, results-driven tuition for 11+, Year 6, KS3, and GCSE in Harrow. Empowering students through bespoke pedagogical frameworks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/registry"
                className="bg-gradient-to-br from-primary to-primary-container text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:scale-[1.02] transition-transform text-center"
              >
                Book a Baseline Assessment
              </Link>
              <Link to="/programs/11-plus" className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-lg text-primary hover:bg-surface-container transition-colors">
                <PlayCircle size={24} />
                Our Methodology
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5] transform lg:rotate-2">
              <img 
                alt="Student focused" 
                className="object-cover w-full h-full" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAY0mu2xIm4egVTuyWY6SmNhphKWbZ8A_SITf60HKSlqEuLXLzc2SXqbOdSiDRNc5EnLBOyiW2ImRg_jqWdfHlGFuHhKyKyDxDoLS2cfV-YszBZZi0Tkobc2aYQBMvnA3NU6DiwH_N1cTYpQzTPkekVBCswqIvQ81r8zUmcuXbS03G-T_DdpiAJA1wMIFsdY_m1x9jktekUKLb2p-E7l2hcG8sp5dR7N5Xu7nUxTpTMfS_jSVq5uGVwTXuG9F0UMg-hZxfmWzfyOU"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            <div className="absolute -bottom-8 -left-8 glass-panel p-6 rounded-2xl shadow-2xl max-w-[200px]">
              <p className="text-secondary font-black text-4xl mb-1">98%</p>
              <p className="text-xs font-bold uppercase tracking-tighter text-on-surface-variant leading-tight">Student Pass Rate for Grammar Schools</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="bg-surface-container-low py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 opacity-70 grayscale contrast-125">
            <p className="text-sm font-black uppercase tracking-widest text-primary whitespace-nowrap">Over a decade of excellence</p>
            <div className="flex flex-wrap justify-center gap-12 items-center">
              <span className="text-2xl font-black font-headline">OFSTED</span>
              <span className="text-2xl font-black font-headline tracking-tighter">CEM/GL FOCUS</span>
              <span className="text-2xl font-black font-headline">KS2/KS3/KS4</span>
              <span className="text-2xl font-black font-headline">HARROW HUB</span>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section id="programs" className="py-20 md:py-32 px-6 max-w-7xl mx-auto">
        <div className="mb-12 md:mb-20">
          <h2 className="text-3xl md:text-5xl font-headline font-extrabold text-primary tracking-tight mb-4">Mastery Programs</h2>
          <p className="text-on-surface-variant text-base md:text-lg">Curated curriculum designed by Dr. Nadhee for high-performance outcomes.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {PROGRAM_DATA.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-square rounded-full overflow-hidden border-[16px] border-surface-container p-4 bg-surface-container-low">
              <img 
                alt="Dr. Nadhee" 
                className="w-full h-full object-cover rounded-full" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAHGYoBspQbE8K1AFjNuMLgtMvxRfPa-k1boGZsYW65U9pF0HdNbC46hsKvKxNcDQFqWs9naRhwNAwMuGXgnMrhb33YUACjg3S_rlxwDhGqmDNTPTcRaFxMpDkqWJEomoIrTBNj1jB_Qr_1fSCXCPLAqCPzkiqFZZbPE0y6oiNQDnoiqB3GS1jbpb5mQRej6k0MDFBdwwtlXMcHcO9HdKcPo1eFfryL7BvgOMWOsBxVUgi7BhPp2L6jzOSWGy4OJHpRLd1g3VZSHI"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute top-10 right-0 glass-panel p-6 rounded-2xl shadow-xl max-w-[240px]">
              <Quote className="text-secondary mb-2" size={32} fill="currentColor" />
              <p className="text-sm italic font-medium text-on-surface-variant">"Tuition is not just about passing exams; it's about building a mind that is capable of excellence in any field."</p>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-headline font-extrabold text-primary mb-8 tracking-tight">The CEO's Methodology</h2>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-6">
              Dr. Nadhee's proprietary pedagogical framework focuses on **Cognitive Retention** and **Psychological Resilience**. We don't just teach the syllabus; we teach the "How" of learning.
            </p>
            <div className="space-y-6">
              {[
                { id: '01', title: 'Baseline Diagnostic', desc: 'Every journey starts with a deep-dive assessment to identify hidden gaps.' },
                { id: '02', title: 'Active Recall Training', desc: 'Replacing passive reading with rigorous active recall techniques.' },
                { id: '03', title: 'Exam-Grade Precision', desc: 'Focusing on mark-scheme requirements and time-management mastery.' }
              ].map((step) => (
                <div key={step.id} className="flex gap-4">
                  <div className="w-12 h-12 bg-secondary-fixed shrink-0 rounded-xl flex items-center justify-center font-black text-on-secondary-fixed">{step.id}</div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">{step.title}</h4>
                    <p className="text-sm text-on-surface-variant">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12 md:mb-16">
            <div>
              <h2 className="text-2xl md:text-3xl font-headline font-black text-primary uppercase tracking-tighter">Community Voice</h2>
              <div className="flex items-center gap-1 mt-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="text-secondary" size={16} fill="currentColor" />)}
                <span className="ml-2 font-bold text-sm text-on-surface-variant">5.0 GOOGLE REVIEWS</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Amara R.', role: 'Parent of Year 5 Student', initial: 'AR', text: "The Academy transformed my son's confidence. He went from struggling with verbal reasoning to securing a place at his first-choice grammar school." },
              { name: 'James P.', role: 'GCSE Parent', initial: 'JP', text: "The small group sizes and focused approach for GCSE Triple Science made all the difference. My daughter achieved Grade 9s across the board." },
              { name: 'Sita K.', role: '11+ Success', initial: 'SK', text: "Highly professional and results-driven. Dr. Nadhee's methodology is truly unique and gets the best out of children without unnecessary stress." }
            ].map((rev, i) => (
              <div key={i} className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-surface-variant/10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center font-bold text-primary">{rev.initial}</div>
                  <div>
                    <h5 className="font-bold text-sm">{rev.name}</h5>
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">{rev.role}</p>
                  </div>
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed italic">"{rev.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
