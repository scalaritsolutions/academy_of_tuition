import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: '11+ Preparation', path: '/programs/11-plus' },
    { name: 'GCSE Mastery', path: '/programs/gcse' },
    { name: 'AI Tutor', path: '/tutor' },
    { name: 'Parent Portal', path: '/portal' },
  ];

  return (
    <header 
      className={cn(
        "sticky top-0 w-full z-50 transition-all duration-300",
        isScrolled ? "bg-white/90 backdrop-blur-xl shadow-lg py-3" : "bg-white/70 backdrop-blur-md py-4"
      )}
    >
      <nav className="flex items-center justify-between px-4 md:px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 md:gap-4">
          <button 
            className="md:hidden text-primary p-2 -ml-2"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
          <Link to="/" className="text-lg md:text-xl font-extrabold text-primary tracking-tighter font-headline">
            Academy of Tuition
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4 lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "text-xs lg:text-sm font-medium transition-colors duration-300 font-label whitespace-nowrap",
                location.pathname === link.path
                  ? "text-secondary font-bold border-b-2 border-secondary"
                  : "text-slate-600 hover:text-primary"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {!isMobileMenuOpen && (
          <Link to="/registry" className="bg-gradient-to-br from-primary to-primary-container text-white px-4 md:px-6 py-2 md:py-2.5 rounded-xl font-headline font-bold text-xs md:text-sm scale-95 active:scale-90 transition-all hover:shadow-lg">
            Enrol Now
          </Link>
        )}
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-[#002045] text-white p-6 flex flex-col h-screen w-screen overflow-y-auto">
          <div className="flex justify-between items-center mb-12">
            <span className="text-xl font-extrabold tracking-tighter font-headline">Academy of Tuition</span>
            <button className="p-2 -mr-2 hover:bg-white/10 rounded-full transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
              <X size={32} />
            </button>
          </div>
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-3xl font-headline font-bold hover:text-secondary transition-colors py-2"
              >
                {link.name}
              </Link>
            ))}
            <Link to="/registry" onClick={() => setIsMobileMenuOpen(false)} className="mt-8 bg-secondary-fixed text-on-secondary-fixed py-4 rounded-xl font-headline font-bold text-lg shadow-2xl active:scale-95 transition-transform text-center">
              Enrol Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
