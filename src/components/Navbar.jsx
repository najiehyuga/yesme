import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX, Menu, X, Mail, Code2 } from 'lucide-react';
import { playCyberSound, toggleSound, isSoundEnabled } from '../utils/sound';

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'timeline', label: 'Pendidikan & Exp' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Kontak' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [soundOn, setSoundOn] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setSoundOn(isSoundEnabled());

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Use IntersectionObserver instead of offsetTop reads on scroll to avoid mobile layout thrashing
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (id) => {
    playCyberSound('click');
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSoundToggle = () => {
    const newState = toggleSound();
    setSoundOn(newState);
  };

  return (
    <>
      {/* Backdrop overlay when mobile menu is open */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 md:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Floating Centered Navbar with Blue Glow Effect */}
      <header className="fixed top-3 md:top-5 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-4xl transition-all duration-300">
        <nav
          aria-label="Navigasi Utama"
          className={`relative flex items-center justify-between px-3.5 sm:px-6 py-2 md:py-2.5 rounded-full border border-[#2c67ed]/50 bg-[#090d1c]/95 backdrop-blur-md md:backdrop-blur-xl shadow-glow-blue transition-all duration-300 ${
            scrolled ? 'border-[#2c67ed]/80 shadow-[0_0_24px_rgba(44,103,237,0.55)]' : ''
          }`}
        >
          {/* Subtle Cyber Corner Indicator */}
          <div className="absolute -top-1 left-6 w-3 h-0.5 bg-[#00f0ff] rounded-full shadow-[0_0_6px_#00f0ff]" />
          <div className="absolute -bottom-1 right-6 w-3 h-0.5 bg-[#ff007f] rounded-full shadow-[0_0_6px_#ff007f]" />

          {/* Logo / Brand Name (Visible on mobile & desktop) */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            onMouseEnter={() => playCyberSound('hover')}
            className="flex items-center gap-2.5 group cursor-pointer min-h-[44px] pr-2"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2c67ed] to-[#00f0ff] p-[1.5px] transition-transform group-hover:scale-105 shadow-[0_0_12px_rgba(44,103,237,0.7)] shrink-0">
              <div className="w-full h-full bg-[#070a14] rounded-[7px] flex items-center justify-center">
                <Code2 className="w-4 h-4 text-[#00f0ff] group-hover:text-[#ff007f] transition-colors" />
              </div>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-heading text-xs font-bold tracking-widest text-white group-hover:text-[#00f0ff] transition-colors">
                NJ<span className="text-[#2c67ed]">.DEV</span>
              </span>
              <span className="text-[9px] font-mono text-[#00f0ff]/75 tracking-tighter">
                v2.0 // ONLINE
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  onMouseEnter={() => playCyberSound('hover')}
                  className={`relative px-3.5 py-1.5 rounded-full font-subheading text-sm font-semibold tracking-wider transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-[#2c67ed]/25 border border-[#2c67ed] shadow-[0_0_15px_rgba(44,103,237,0.5)]'
                      : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#00f0ff] shadow-[0_0_6px_#00f0ff]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Action: Sound Toggle + Contact CTA + Mobile Menu Button */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Audio Synth Sound Toggle (44px tap target) */}
            <button
              onClick={handleSoundToggle}
              title={soundOn ? 'Matikan Efek Suara Cyber' : 'Aktifkan Efek Suara Cyber'}
              aria-label={soundOn ? 'Matikan Efek Suara Cyber' : 'Aktifkan Efek Suara Cyber'}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-slate-700 hover:border-[#00f0ff] bg-slate-900/60 text-slate-300 hover:text-[#00f0ff] transition-all active:scale-95"
            >
              {soundOn ? (
                <Volume2 className="w-4 h-4 text-[#00f0ff]" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-500" />
              )}
            </button>

            {/* Quick Contact CTA (Desktop / Tablet) */}
            <button
              onClick={() => handleNavClick('contact')}
              onMouseEnter={() => playCyberSound('hover')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-full font-heading text-xs font-bold text-white bg-gradient-to-r from-[#2c67ed] to-[#5487ff] hover:from-[#3573fa] hover:to-[#6ba0ff] shadow-[0_0_15px_rgba(44,103,237,0.6)] hover:shadow-[0_0_20px_rgba(44,103,237,0.9)] transition-all active:scale-95"
            >
              <Mail className="w-3.5 h-3.5 text-[#00f0ff]" />
              <span>KONTAK</span>
            </button>

            {/* Mobile Menu Button (44px tap target) */}
            <button
              onClick={() => {
                playCyberSound('click');
                setMobileMenuOpen((prev) => !prev);
              }}
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-[#2c67ed]/50 text-slate-200 hover:text-white bg-slate-900/80 active:scale-95 transition-transform"
              aria-label={mobileMenuOpen ? 'Tutup Menu Navigasi' : 'Buka Menu Navigasi'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#ff007f]" /> : <Menu className="w-5 h-5 text-[#00f0ff]" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu with Cyber styling */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mt-2.5 p-3.5 rounded-2xl border border-[#2c67ed]/70 bg-[#090d1c] shadow-[0_14px_40px_rgba(5,6,8,0.9)]"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => handleNavClick(link.id)}
                      className={`flex items-center justify-between px-4 min-h-[46px] rounded-xl font-subheading text-base font-semibold text-left transition-all active:scale-[0.99] ${
                        isActive
                          ? 'text-white bg-[#2c67ed]/20 border border-[#2c67ed] shadow-[0_0_12px_rgba(44,103,237,0.35)]'
                          : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="w-2 h-2 rounded-full bg-[#00f0ff] shadow-[0_0_8px_#00f0ff]" />}
                    </button>
                  );
                })}
                <button
                  onClick={() => handleNavClick('contact')}
                  className="mt-2 w-full min-h-[48px] rounded-xl font-heading text-xs font-bold text-center text-white bg-gradient-to-r from-[#2c67ed] to-[#00f0ff] shadow-[0_0_15px_rgba(44,103,237,0.5)] active:scale-[0.99] transition-transform"
                >
                  HUBUNGI SAYA / HIRE ME
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
