import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Calendar, 
  CreditCard, 
  MessageSquare, 
  User, 
  ChevronRight, 
  Bell, 
  BookOpen, 
  Clock, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function ParentPortal() {
  const mockStudent = {
    name: "Alex Johnson",
    program: "11+ Preparation (Year 5)",
    progress: 82,
    nextSession: "Tomorrow at 4:30 PM",
    recentScores: [
      { subject: "Verbal Reasoning", score: 85, date: "Mar 20" },
      { subject: "Maths Non-Verbal", score: 78, date: "Mar 15" },
      { subject: "English Comprehension", score: 83, date: "Mar 10" }
    ],
    schedule: [
      { id: 1, title: "11+ Intensive Session", time: "Every Tuesday 4:30-6:30 PM", type: "Academy Hub" },
      { id: 2, title: "CEM/GL Focus Prep", time: "Every Thursday 4:30-6:30 PM", type: "Academy Hub" },
      { id: 3, title: "Diagnostic Review", time: "Last Sunday of Month 10:00-11:00 AM", type: "Online" }
    ]
  };

  return (
    <main className="min-h-screen bg-surface py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-headline font-extrabold text-primary mb-2 tracking-tight">Parent Portal</h1>
            <p className="text-on-surface-variant">Welcome back. Monitoring student excellence and milestones.</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow relative">
              <Bell size={20} className="text-primary" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-secondary rounded-full" />
            </button>
            <div className="flex items-center gap-3 bg-white p-2 pr-6 rounded-xl shadow-sm">
              <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">AJ</div>
              <div>
                <p className="text-xs font-bold text-primary">Alex Johnson</p>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Year 5 Student</p>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-8">
            {/* Progress Card */}
            <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-outline-variant/10">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-3">
                  <div className="bg-secondary-fixed p-2 rounded-lg">
                    <TrendingUp className="text-on-secondary-fixed" size={24} />
                  </div>
                  <h2 className="text-2xl font-headline font-bold text-primary">Academic Progress</h2>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Updated Yesterday</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="relative w-48 h-48 mx-auto md:mx-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="currentColor"
                      strokeWidth="16"
                      fill="transparent"
                      className="text-surface-container"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="currentColor"
                      strokeWidth="16"
                      fill="transparent"
                      strokeDasharray={552.92}
                      strokeDashoffset={552.92 * (1 - mockStudent.progress / 100)}
                      className="text-secondary transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-black text-primary">{mockStudent.progress}%</span>
                    <span className="text-[10px] font-bold uppercase text-on-surface-variant">Target: 90%</span>
                  </div>
                </div>

                <div className="space-y-6">
                  {mockStudent.recentScores.map((item, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-sm font-bold text-primary">
                        <span>{item.subject}</span>
                        <span>{item.score}%</span>
                      </div>
                      <div className="h-2 bg-surface-container rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${item.score}%` }}
                          className="h-full bg-primary"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Upcoming Schedule */}
            <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-outline-variant/10">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-primary-container p-2 rounded-lg">
                  <Calendar className="text-white" size={24} />
                </div>
                <h2 className="text-2xl font-headline font-bold text-primary">Upcoming Schedule</h2>
              </div>

              <div className="space-y-4">
                {mockStudent.schedule.map((session) => (
                  <div key={session.id} className="flex items-center justify-between p-6 bg-surface-container-low rounded-2xl hover:bg-surface-container-high transition-colors group">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-primary font-bold">
                        {session.id === 1 ? 'TUE' : session.id === 2 ? 'THU' : 'SUN'}
                      </div>
                      <div>
                        <h4 className="font-bold text-primary mb-1">{session.title}</h4>
                        <div className="flex items-center gap-4 text-xs text-on-surface-variant">
                          <span className="flex items-center gap-1"><Clock size={14} /> {session.time}</span>
                          <span className="flex items-center gap-1 font-bold uppercase tracking-tighter text-secondary">{session.type}</span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight size={20} className="text-outline-variant group-hover:translate-x-1 transition-transform" />
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-4 space-y-8">
            {/* Quick Actions */}
            <div className="bg-primary text-white rounded-[2rem] p-8 relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-xl font-headline font-bold mb-6 italic text-secondary">Harrow Tuition Hub</h3>
                <div className="space-y-4">
                  <button className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl p-4 flex items-center gap-4 border border-white/10 transition-colors">
                    <CreditCard size={20} className="text-secondary-fixed" />
                    <span className="text-sm font-bold">Pay Outstanding (£140)</span>
                  </button>
                  <button className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl p-4 flex items-center gap-4 border border-white/10 transition-colors">
                    <MessageSquare size={20} className="text-secondary-fixed" />
                    <span className="text-sm font-bold">Message Dr. Nadhee</span>
                  </button>
                  <button className="w-full bg-white/20 rounded-xl p-4 flex items-center gap-4 border border-white/10">
                    <BookOpen size={20} className="text-secondary-fixed" />
                    <span className="text-sm font-bold">Homework Materials</span>
                  </button>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary rounded-full blur-[80px] opacity-20 -mr-16 -mt-16" />
            </div>

            {/* Attendance Summary */}
            <div className="bg-surface-container-low rounded-[2rem] p-8 border border-outline-variant/10">
              <h3 className="font-headline font-bold text-primary mb-6">Attendance Record</h3>
              <div className="space-y-4">
                {[
                  { month: "March", present: 8, absent: 0 },
                  { month: "February", present: 7, absent: 1 },
                  { month: "January", present: 8, absent: 0 }
                ].map((row, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm">
                    <span className="text-sm font-bold text-primary">{row.month}</span>
                    <div className="flex gap-2">
                      <span className="text-[10px] font-black px-2 py-1 bg-green-50 text-green-600 rounded">PRESENT {row.present}</span>
                      {row.absent > 0 && (
                        <span className="text-[10px] font-black px-2 py-1 bg-red-50 text-red-600 rounded">ABSENT {row.absent}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notices */}
            <div className="bg-secondary-fixed text-on-secondary-fixed rounded-[2rem] p-8">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle size={20} />
                <h3 className="font-headline font-black text-sm uppercase tracking-widest">Notice Board</h3>
              </div>
              <p className="text-xs leading-relaxed mb-4">Easter Break starts on April 4th. All sessions will resume on April 21st. Homework packets have been uploaded to the dashboard.</p>
              <button className="text-xs font-black border-b-2 border-on-secondary-fixed">DOWNLOAD CALENDAR</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
