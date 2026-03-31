import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, Plus, Mic, Verified, Camera, Image as ImageIcon, Sparkles } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  image?: string;
  timestamp: string;
  isHint?: boolean;
}

export default function TutorChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'ai',
      content: "Hello! I'm your Academy AI Tutor. Upload a photo of your homework or type a question, and I'll guide you through the methodology.",
      timestamp: '14:00'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleStudentQuery = async (query: string, image?: string) => {
    setIsTyping(true);
    
    // Simulate Academy Method: Observation -> Hint -> Solution
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setMessages(prev => {
      const userMessageCount = prev.filter(m => m.role === 'user').length;
      let content = "";
      
      if (userMessageCount === 1) {
        content = "Step 1: The Observer Role. I've analyzed your input. Look at the pattern of the sequence. What do you notice about the relationship between the first and second terms?";
      } else if (userMessageCount === 2) {
        content = "Step 2: Hint-First Nudge. That's a sharp observation! Now, consider how the common difference might be changing. Does it follow a linear or geometric progression?";
      } else {
        content = "Step 3: Solution Mastery. Excellent work! You've identified the core logic. Here is the full step-by-step solution to master this problem type: [Detailed Solution...]";
      }
      
      const aiResponse: Message = {
        id: Date.now().toString(),
        role: 'ai',
        content,
        isHint: userMessageCount < 3,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      return [...prev, aiResponse];
    });
    
    setIsTyping(false);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    handleStudentQuery(input);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const userMsg: Message = {
          id: Date.now().toString(),
          role: 'user',
          content: "Can you help me with this question?",
          image: event.target?.result as string,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, userMsg]);
        handleStudentQuery("Image query", event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-surface pt-24 pb-12 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold uppercase tracking-wider">
            <Sparkles size={14} />
            New: 24/7 AI Tutor
          </div>
          <h1 className="text-5xl lg:text-7xl font-headline font-extrabold text-primary tracking-tight leading-[1.1]">
            Master Exams with <span className="text-secondary">Step-by-Step</span> AI support.
          </h1>
          <p className="text-lg text-on-surface-variant font-medium">
            Our AI Assistant doesn't just give answers—it teaches the methodology, guided by the Academy's elite pedagogical framework.
          </p>
          
          <div className="bg-surface-container rounded-3xl p-8 mt-12">
            <h3 className="text-2xl font-headline font-bold text-primary mb-4">The Academy Method</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['Observation First', 'Logic Second', 'Solution Last'].map((step, i) => (
                <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-outline-variant/10">
                  <div className="text-xs font-black text-secondary mb-1">STEP 0{i+1}</div>
                  <div className="font-bold text-primary">{step}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-secondary-fixed to-primary-fixed/20 rounded-[3rem] blur-3xl opacity-30" />
          
          {/* iPhone Frame */}
          <div className="relative bg-on-surface p-4 rounded-[3.5rem] shadow-2xl border-8 border-on-surface-variant/10 aspect-[9/18.5] max-w-[350px] mx-auto overflow-hidden">
            <div className="bg-surface-bright h-full w-full rounded-[2.5rem] flex flex-col overflow-hidden relative">
              {/* Header */}
              <div className="bg-primary-container p-4 pt-8 text-white flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-black text-xs">AT</div>
                <div>
                  <div className="text-sm font-bold flex items-center gap-1">
                    AT AI Tutor <Verified size={12} className="text-blue-300" fill="currentColor" />
                  </div>
                  <div className="text-[10px] opacity-80">Always active</div>
                </div>
              </div>

              {/* Chat Area */}
              <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-slate-50/50">
                <AnimatePresence initial={false}>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className={cn(
                        "flex flex-col gap-1",
                        msg.role === 'user' ? "items-end" : "items-start"
                      )}
                    >
                      <div className={cn(
                        "p-3 rounded-2xl max-w-[90%] shadow-sm text-[11px] leading-relaxed",
                        msg.role === 'user' 
                          ? "bg-primary text-white rounded-tr-none" 
                          : "glass-card border border-primary/10 text-on-surface rounded-tl-none"
                      )}>
                        {msg.image && (
                          <div className="rounded-xl overflow-hidden mb-2">
                            <img src={msg.image} className="w-full h-32 object-cover" />
                          </div>
                        )}
                        {msg.isHint && <span className="font-bold text-secondary block mb-1">Academy Method</span>}
                        {msg.content}
                      </div>
                      <span className="text-[9px] text-on-surface-variant font-medium">{msg.timestamp}</span>
                    </motion.div>
                  ))}
                  {isTyping && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-1">
                      <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-secondary rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-2 h-2 bg-secondary rounded-full animate-bounce [animation-delay:0.4s]" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Input */}
              <div className="p-3 bg-white border-t border-outline-variant/10 flex items-center gap-2">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="text-slate-400 hover:text-primary"
                >
                  <Plus size={20} />
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleImageUpload}
                />
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type a message..."
                  className="flex-1 bg-surface-container rounded-full px-4 py-2 text-[10px] border-none focus:ring-1 focus:ring-primary/20"
                />
                <button onClick={handleSend} className="text-primary">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
