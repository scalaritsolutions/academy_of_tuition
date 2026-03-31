import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  Clock, 
  Users, 
  Award, 
  BookOpen, 
  Target, 
  ArrowRight,
  TrendingUp,
  FlaskConical,
  GraduationCap
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ElevenPlus() {
  const curriculum = [
    { title: "Verbal Reasoning", level: "CEM/GL Focus", items: ["Vocabulary Mastery", "Logical Sequences", "Cloze Procedures"] },
    { title: "Mathematics", level: "KS2+ High Level", items: ["Complex Word Problems", "Mental Arithmetic", "Data Interpretation"] },
    { title: "Non-Verbal Literacy", level: "Logic Based", items: ["Spatial Awareness", "Pattern Analysis", "3D Visualization"] },
    { title: "Creative Writing", level: "GCSE Foundation", items: ["Descriptive Flair", "Grammar Precision", "Narrative Structure"] }
  ];

  return (
    <main className="min-h-screen bg-surface">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-primary text-white">
        <div className="absolute inset-0 z-0">
          <img 
            alt="11+ Preparation" 
            className="w-full h-full object-cover opacity-40" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3455aE6VzS_oVbWv8WJjFv_rL7G3u8X6sV99f4E8H7J_6V5V4vL3vL2vL1vL0vL" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-primary/60 to-primary" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-headline font-extrabold mb-6 tracking-tighter"
          >
            The 11+ <span className="text-secondary italic">Excellence</span> Program
          </motion.h1>
          <p className="text-xl md:text-2xl font-light opacity-90 max-w-2xl mx-auto mb-10 leading-relaxed">
            Harrow's premiere preparation hub for CEM and GL grammar school assessments. Results that transform futures.
          </p>
          <Link to="/registry" className="bg-secondary-fixed text-on-secondary-fixed px-10 py-5 rounded-2xl font-headline font-black text-lg shadow-2xl hover:scale-105 transition-transform inline-block">
            Secure a Seat for 2025
          </Link>
        </div>
      </section>

      {/* Program Stats */}
      <section className="py-20 px-6 max-w-7xl mx-auto -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Users, label: "Small Group Focus", value: "8:1 Ratio" },
            { icon: Award, label: "Grammar Pass Rate", value: "98.4%" },
            { icon: Clock, label: "Weekly Commitment", value: "5 Hours" }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-xl flex items-center gap-6 border border-outline-variant/10">
              <div className="bg-secondary-fixed p-4 rounded-2xl">
                <stat.icon className="text-on-secondary-fixed" size={32} />
              </div>
              <div>
                <p className="text-4xl font-black text-primary mb-1">{stat.value}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum Breakdown */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3">
            <h2 className="text-4xl font-headline font-extrabold text-primary mb-6">Rigorous Curriculum</h2>
            <p className="text-on-surface-variant mb-8 text-lg leading-relaxed">
              Our 11+ syllabus is designed by Dr. Nadhee to bridge the gap between primary school and the high-intensity requirements of grammar school exams.
            </p>
            <div className="space-y-4">
              <div className="p-4 bg-surface-container rounded-2xl flex items-center gap-4">
                <CheckCircle2 className="text-green-600" />
                <span className="font-bold text-primary">CEM Exam Framework</span>
              </div>
              <div className="p-4 bg-surface-container rounded-2xl flex items-center gap-4">
                <CheckCircle2 className="text-green-600" />
                <span className="font-bold text-primary">GL Assessment Focus</span>
              </div>
            </div>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {curriculum.map((topic, i) => (
              <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-outline-variant/10 hover:shadow-xl transition-all group">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-headline font-extrabold text-primary">{topic.title}</h3>
                  <span className="text-[10px] font-black px-2 py-1 bg-secondary-fixed text-on-secondary-fixed rounded uppercase">{topic.level}</span>
                </div>
                <ul className="space-y-3">
                  {topic.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-on-surface-variant font-medium">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <img 
              alt="Intensive Session" 
              className="rounded-[3rem] shadow-2xl skew-y-3" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMN-D-6_Gv3_6_6_6_6_6_6_6_6_6_6" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -right-8 bg-secondary-fixed p-8 rounded-3xl shadow-2xl text-on-secondary-fixed max-w-[200px]">
              <TrendingUp size={48} className="mb-4" />
              <p className="text-lg font-black italic">Rapid Growth</p>
              <p className="text-xs font-bold leading-relaxed">Students on this track show 40% improvement in mock results in 12 weeks.</p>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-headline font-extrabold mb-8 italic text-secondary">The Academy Method</h2>
            <div className="space-y-10">
              {[
                { title: "Vocabulary Building", desc: "Immersion in 'Tier 2' high-frequency words crucial for comprehension reading." },
                { title: "Logic Training", desc: "Non-verbal reasoning mastery through logic puzzles and pattern recognition." },
                { title: "Exam Conditioning", desc: "Strict timed practice sessions to build psychological resilience for the day." }
              ].map((step, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-12 h-12 rounded-full border-2 border-secondary flex items-center justify-center font-black text-secondary shrink-0">0{i+1}</div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                    <p className="opacity-80 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <GraduationCap size={64} className="mx-auto mb-8 text-primary" />
          <h2 className="text-4xl font-headline font-extrabold text-primary mb-6">A Legacy of Success in Harrow</h2>
          <p className="text-on-surface-variant text-lg mb-10">
            Our 11+ program is currently at 90% capacity for the 2025 intake. Secure your child's diagnostic assessment today.
          </p>
          <Link to="/registry" className="bg-primary text-white px-10 py-5 rounded-2xl font-headline font-black text-lg shadow-xl inline-flex items-center gap-3 hover:gap-6 transition-all">
            Join the Cohort <ArrowRight />
          </Link>
        </div>
      </section>
    </main>
  );
}
