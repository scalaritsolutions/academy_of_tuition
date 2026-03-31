import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Mail, 
  Phone, 
  GraduationCap 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Registry() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <main className="min-h-screen bg-surface flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full bg-white rounded-[3rem] p-12 text-center shadow-2xl border border-outline-variant/10"
        >
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={56} />
          </div>
          <h1 className="text-4xl font-headline font-black text-primary mb-6">Success! Application Received.</h1>
          <p className="text-xl text-on-surface-variant mb-10 leading-relaxed">
            Thank you for registering for a baseline assessment. Our specialist registrar will call you within 24 hours to schedule your session at our Harrow Hub.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            <div className="p-6 bg-surface-container rounded-2xl text-left">
              <Clock className="text-secondary mb-2" size={24} />
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Next Step</p>
              <p className="font-bold text-primary">Phone Consultation</p>
            </div>
            <div className="p-6 bg-surface-container rounded-2xl text-left">
              <MapPin className="text-secondary mb-2" size={24} />
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Location</p>
              <p className="font-bold text-primary">Harrow Academy Hub</p>
            </div>
          </div>
          <Link to="/" className="inline-block bg-primary text-white px-10 py-5 rounded-2xl font-headline font-black text-lg shadow-xl hover:scale-105 transition-transform">
            Return to Dashboard
          </Link>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-surface py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left Side: Editorial Content */}
          <div className="space-y-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-secondary-fixed text-on-secondary-fixed text-xs font-black uppercase tracking-widest mb-6">
                <ShieldCheck size={14} fill="currentColor" />
                Ofsted Registered Hub
              </div>
              <h1 className="text-5xl md:text-6xl font-headline font-black text-primary tracking-tighter leading-tight">
                 Register for your <br/><span className="text-secondary italic">Baseline Diagnostic.</span>
              </h1>
            </div>

            <p className="text-xl text-on-surface-variant leading-relaxed">
              Every student's journey starts with a deep-dive assessment. We identify hidden gaps in knowledge and create a bespoke pedagogical framework for their success.
            </p>

            <div className="space-y-6">
              {[
                { title: "One-on-One Review", desc: "A 60-minute intensive diagnostic with a senior registrar." },
                { title: "Data-Driven Feedback", desc: "Receive a full report on strengths and growth areas." },
                { title: "Bespoke Pathway", desc: "Crafting the optimal curriculum for your child's goals." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                   <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center shrink-0">
                      <CheckCircle2 className="text-primary" size={20} />
                   </div>
                   <div>
                      <h4 className="font-bold text-primary">{item.title}</h4>
                      <p className="text-sm text-on-surface-variant">{item.desc}</p>
                   </div>
                </div>
              ))}
            </div>

            <div className="p-8 bg-primary-container text-white rounded-[2rem] shadow-xl relative overflow-hidden">
               <div className="relative z-10">
                  <p className="text-sm font-bold uppercase tracking-widest text-secondary-fixed mb-2">Harrow Contact</p>
                  <p className="text-2xl font-headline font-black mb-6">Need assistance?</p>
                  <div className="space-y-3">
                     <div className="flex items-center gap-3 text-sm opacity-80">
                        <Phone size={16} /> +44 20 8000 0000
                     </div>
                     <div className="flex items-center gap-3 text-sm opacity-80">
                        <Mail size={16} /> admissions@academytuition.co.uk
                     </div>
                  </div>
               </div>
               <GraduationCap className="absolute -right-12 -bottom-12 opacity-10" size={200} />
            </div>
          </div>

          {/* Right Side: Registration Form */}
          <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-outline-variant/10">
            <h2 className="text-3xl font-headline font-black text-primary mb-8 tracking-tight">Application Form</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Parent First Name</label>
                  <input required type="text" className="w-full bg-surface-container-low border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-secondary/20" placeholder="Jane" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Parent Last Name</label>
                  <input required type="text" className="w-full bg-surface-container-low border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-secondary/20" placeholder="Smith" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Contact Email</label>
                <input required type="email" className="w-full bg-surface-container-low border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-secondary/20" placeholder="jane@example.com" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Phone Number</label>
                <input required type="tel" className="w-full bg-surface-container-low border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-secondary/20" placeholder="+44 7000 000000" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Student's Current Year</label>
                <select required className="w-full bg-surface-container-low border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-secondary/20">
                  <option value="">Select Year Group</option>
                  <option>Year 4</option>
                  <option>Year 5</option>
                  <option>Year 6</option>
                  <option>Year 7-9 (KS3)</option>
                  <option>Year 10-11 (GCSE)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Program of Interest</label>
                <div className="grid grid-cols-1 gap-2">
                   {['11+ Preparation', 'GCSE Mastery', 'SATs Year 6', 'AI Tutor Pilot'].map((prog) => (
                      <label key={prog} className="flex items-center gap-4 p-4 rounded-2xl border border-outline-variant/20 hover:bg-surface-container transition-colors cursor-pointer group">
                         <input type="radio" name="program" className="text-primary focus:ring-primary h-4 w-4" />
                         <span className="text-sm font-bold text-primary group-hover:text-secondary transition-colors">{prog}</span>
                      </label>
                   ))}
                </div>
              </div>

              <button type="submit" className="w-full bg-primary text-white py-6 rounded-3xl font-headline font-black text-xl shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 mt-8">
                Submit Application <ArrowRight />
              </button>
              <p className="text-center text-[10px] text-on-surface-variant font-bold uppercase tracking-widest opacity-60">Data secured by Academy Hub protocols</p>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
