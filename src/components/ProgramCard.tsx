import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Program } from '@/src/data/programs';
import { cn } from '@/src/lib/utils';
import { Link } from 'react-router-dom';

interface ProgramCardProps {
  program: Program;
}

export default function ProgramCard({ program }: ProgramCardProps) {
  const isDark = program.color === 'dark';

  if (program.id === 'gcse-mastery') {
    return (
      <div className="md:col-span-12 grid grid-cols-1 lg:grid-cols-2 bg-surface-container rounded-[2rem] overflow-hidden shadow-sm">
        <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-headline font-extrabold text-primary mb-6">{program.title} ({program.yearGroup})</h3>
          <p className="text-on-surface-variant text-base md:text-lg mb-8 leading-relaxed">
            {program.description}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {program.subFeatures?.map((f, i) => (
              <div key={i} className="flex items-start gap-4">
                <f.icon className="text-primary" size={24} />
                <div>
                  <h4 className="font-bold text-primary">{f.title}</h4>
                  <p className="text-xs text-on-surface-variant">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/programs/gcse" className="mt-10 self-start text-primary font-bold underline decoration-secondary decoration-2 underline-offset-8 hover:decoration-4 transition-all">
            View {program.tag}
          </Link>
        </div>
        <div className="relative min-h-[400px]">
          <img 
            alt="Student studying" 
            className="absolute inset-0 w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsENNyrfSF5AknX3z0LxMu-fjmBhsIbozJ6BwVeTfGZYSKadiuryNveKQkYh2ovbeZ3sQjcWeLllW5fw2grfceSt7DsDLLfw3Qxk-KPwk3oiCPiu_aUyFXMZ6udJkclfGVE211i9y2sy0hfK4-YStT-jXCc1puqp8OvqVBaODTSOqCT1Owyls2VpNlagWI6AFESSAU35L9p03-B4hZImRCGlwEJkbBC0Q3c1m9hXZI_LKSr21REO4t82I92obC8-cKWm21JSJesq8"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      "p-6 sm:p-8 md:p-10 rounded-[2rem] shadow-[0_24px_48px_rgba(25,28,30,0.04)] hover:shadow-xl transition-all border border-surface-variant/20 flex flex-col justify-between group relative overflow-hidden",
      isDark ? "md:col-span-5 bg-primary-container text-white" : "md:col-span-7 bg-surface-container-lowest"
    )}>
      {isDark && <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl" />}
      
      <div className="relative z-10">
        <div className={cn(
          "w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform",
          isDark ? "bg-white/10 backdrop-blur" : "bg-primary-fixed"
        )}>
          <program.icon className={isDark ? "text-secondary-fixed" : "text-primary"} size={32} />
        </div>
        <h3 className={cn("text-2xl md:text-3xl font-headline font-extrabold mb-4", isDark ? "text-white" : "text-primary")}>
          {program.title} ({program.yearGroup})
        </h3>
        <p className={cn("leading-relaxed mb-6 text-base md:text-lg", isDark ? "text-primary-fixed/80" : "text-on-surface-variant")}>
          {program.description}
        </p>

        {program.features.length > 0 && (
          <ul className="space-y-3 mb-8">
            {program.features.map((f, i) => (
              <li key={i} className="flex items-center gap-3 font-medium">
                <CheckCircle className="text-secondary" size={20} fill="currentColor" />
                <span className={isDark ? "text-white" : "text-on-surface"}>{f}</span>
              </li>
            ))}
          </ul>
        )}

        {program.focusAreas && (
          <>
            <p className="text-sm font-bold tracking-widest uppercase mb-4 opacity-60">Focus Areas</p>
            <div className="flex flex-wrap gap-2">
              {program.focusAreas.map((area, i) => (
                <span key={i} className="px-3 py-1 rounded-lg bg-white/10 text-xs font-bold uppercase">
                  {area}
                </span>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex items-center justify-between mt-12 relative z-10">
        {isDark ? (
          <div>
            <p className="text-3xl font-black mb-2">{program.tag}</p>
            <p className="text-xs font-bold text-secondary-fixed tracking-widest uppercase">Targeted Success</p>
          </div>
        ) : (
          <>
            <span className="text-sm font-bold bg-secondary-fixed/30 text-secondary px-4 py-1.5 rounded-full">
              {program.tag}
            </span>
            <Link 
              className="text-primary font-bold flex items-center gap-1 group-hover:gap-3 transition-all" 
              to={program.id === 'eleven-plus' ? "/programs/11-plus" : "/programs/gcse"}
            >
              Explore Curriculum <ArrowRight size={20} />
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
