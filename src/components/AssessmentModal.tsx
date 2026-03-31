import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2 } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AssessmentModal({ isOpen, onClose }: ModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      onClose();
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-lg overflow-hidden"
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-headline font-extrabold text-primary tracking-tight">
                  {isSubmitted ? 'Booking Confirmed' : 'Book Assessment'}
                </h2>
                <button onClick={onClose} className="text-slate-400 hover:text-primary transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              {isSubmitted ? (
                <div className="text-center py-12">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle2 size={48} />
                  </motion.div>
                  <p className="text-xl font-bold text-primary mb-2">Success!</p>
                  <p className="text-on-surface-variant">
                    We've received your request. One of our specialists will contact you within 24 hours to finalize the schedule.
                  </p>
                </div>
              ) : (
                <>
                  <p className="text-on-surface-variant mb-8">
                    Select a time for your child's baseline diagnostic assessment. We'll identify hidden gaps and create a bespoke plan.
                  </p>

                  <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Parent Name</label>
                      <input required type="text" className="w-full bg-surface-container border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/20" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Student Year Group</label>
                      <select required className="w-full bg-surface-container border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/20">
                        <option>Year 4</option>
                        <option>Year 5</option>
                        <option>Year 6</option>
                        <option>Year 10</option>
                        <option>Year 11</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Phone Number</label>
                      <input required type="tel" className="w-full bg-surface-container border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/20" placeholder="+44 7000 000000" />
                    </div>
                    
                    <button type="submit" className="w-full bg-gradient-to-br from-primary to-primary-container text-white py-4 rounded-xl font-bold text-lg shadow-xl hover:scale-[1.02] transition-transform mt-4">
                      Confirm Booking
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
