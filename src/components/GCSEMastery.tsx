import React from 'react';
import { motion } from 'motion/react';
import { 
  FlaskConical, 
  Calculator, 
  Zap, 
  Target, 
  CheckCircle2, 
  ChevronRight, 
  GraduationCap, 
  Microscope, 
  Atom, 
  Infinity 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function GCSEMastery() {
  const deepDives = [
    { 
      title: "Triple Science", 
      icon: FlaskConical, 
      desc: "Bio, Chem, Phys Mastery. Bridging the gap from Year 9 foundation to Grade 9 precision.",
      features: ["Experimental Design", "Data Interpretation", "Quantitative Science"] 
    },
    { 
      title: "Algebraic Mastery", 
      icon: Infinity, 
      desc: "Deep focus on GCSE Higher Maths. Complex quadratic models and geometric proofs.",
      features: ["Vector Proofs", "Non-Linear Equations", "Advanced Calculus"] 
    },
    { 
      title: "English Literature", 
      icon: GraduationCap, 
      desc: "Critical analysis of set texts. Building the 'Point-Evidence-Explain' framework for Top Grades.",
      features: ["Shakespeare Focus", "Modern Drama", "Poetry Anthology"] 
    }
  ];

  return (
    <main className="min-h-screen bg-surface">
      {/* Editorial Hero */}
      <section className="relative pt-32 pb-24 px-6 bg-white border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-primary text-white text-xs font-black uppercase tracking-widest mb-8">
              <Zap size={14} fill="currentColor" />
              Elite GCSE Track
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-black text-primary tracking-tighter leading-tight mb-8">
              Bridge the Gap to <br/><span className="text-secondary italic">Grade 9.</span>
            </h1>
            <p className="text-xl text-on-surface-variant mb-10 max-w-xl leading-relaxed">
              Dr. Nadhee's proprietary 3-hour mastery cycles for Year 10 and 11 students. We don't just teach the syllabus; we teach the mark-scheme.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/registry" className="bg-primary text-white px-8 py-5 rounded-2xl font-headline font-black text-lg shadow-xl hover:scale-105 transition-transform text-center">
                Baseline Assessment
              </Link>
              <a href="#curriculum" className="flex items-center justify-center gap-2 px-8 py-5 rounded-2xl font-headline font-black text-lg text-primary hover:bg-surface-container transition-colors">
                View Timetable <ChevronRight />
              </a>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative z-10 skew-x-1">
              <img 
                alt="GCSE Science" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD938_38_38_38_38_38_38_38_38_38" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-secondary-fixed rounded-full blur-[80px] opacity-40 -z-10" />
          </div>
        </div>
      </section>

      {/* Mastery Framework */}
      <section id="curriculum" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-headline font-extrabold text-primary mb-6">Subject Hub Deep Dives</h2>
          <p className="text-on-surface-variant text-lg">Specialised intensive sessions designed for high-performance outcomes.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {deepDives.map((dive, i) => (
            <div key={i} className="flex flex-col h-full group">
              <div className="bg-surface-container-low p-10 rounded-[3rem] border border-outline-variant/10 flex-grow hover:border-secondary transition-all group-hover:shadow-xl relative overflow-hidden">
                <dive.icon size={48} className="text-primary mb-8" />
                <h3 className="text-2xl font-headline font-black text-primary mb-4">{dive.title}</h3>
                <p className="text-on-surface-variant mb-8 leading-relaxed italic">"{dive.desc}"</p>
                
                <div className="space-y-4">
                  {dive.features.map((f, j) => (
                    <div key={j} className="flex items-center gap-3 text-sm font-bold text-primary">
                      <CheckCircle2 size={18} className="text-secondary" />
                      {f}
                    </div>
                  ))}
                </div>
                <div className="absolute -bottom-4 -right-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <dive.icon size={160} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The 3-Hour Cycle Focus */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-4">
              <h2 className="text-4xl font-headline font-black italic text-secondary mb-6">The 3-Hour Cycle</h2>
              <p className="opacity-80 text-lg leading-relaxed mb-8">
                Passive learning is the enemy of Grade 9 results. Our GCSE program is built on high-intensity blocks that focus on retrieval, not just reading.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-3xl font-black text-secondary-fixed mb-2">60m</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest leading-tight">Retrieval & Theory Review</p>
                </div>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-3xl font-black text-secondary-fixed mb-2">90m</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest leading-tight">Exam Board Application</p>
                </div>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10 col-span-2">
                  <p className="text-3xl font-black text-secondary-fixed mb-2">30m</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest leading-tight">Precision Feedback Loop</p>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { label: "BIOLOGY", icon: Microscope },
                { label: "CHEMISTRY", icon: FlaskConical },
                { label: "PHYSICS", icon: Atom },
                { label: "MATHS HIGHER", icon: Calculator },
                { label: "ENGLIT CORE", icon: GraduationCap },
                { label: "ENG LANG", icon: Target }
              ].map((sub, i) => (
                <div key={i} className="aspect-square bg-white/10 hover:bg-secondary-fixed hover:text-on-secondary-fixed rounded-3xl flex flex-col items-center justify-center gap-4 transition-all cursor-pointer group shadow-xl">
                  <div className="p-4 bg-white/5 rounded-2xl">
                    <sub.icon size={32} />
                  </div>
                  <span className="text-xs font-black tracking-widest">{sub.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-24 px-6 bg-surface-container-low text-primary">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-md">
            <h2 className="text-3xl font-black font-headline uppercase italic">Harrow High Performers</h2>
            <p className="mt-4 opacity-70">Over 85% of our 2024 GCSE cohort achieved Grade 8 or 9 across their core subjects.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-12">
             <div className="text-center">
                <p className="text-5xl font-black mb-1">94%</p>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Success In Maths Higher</p>
             </div>
             <div className="text-center">
                <p className="text-5xl font-black mb-1">Grade 9s</p>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Over 1,200 Secured</p>
             </div>
          </div>
        </div>
      </section>
      
      {/* FINAL CTA */}
      <section className="py-24 px-6 text-center">
         <h2 className="text-4xl font-headline font-extrabold text-primary mb-8 px-6">Ready for the Mastery Cycle?</h2>
         <Link to="/registry" className="editorial-gradient text-white px-12 py-6 rounded-3xl font-headline font-black text-xl shadow-2xl hover:scale-105 transition-all inline-block uppercase tracking-widest">
            Apply for Assessment
         </Link>
      </section>
    </main>
  );
}
