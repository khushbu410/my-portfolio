import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace('#', ''));
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${id}`);
            }
          });
        },
        { rootMargin: '-35% 0px -50% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto max-w-5xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3 rounded-full border-2 border-charcoal transition-all duration-300 ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-md shadow-playful-sm'
            : 'bg-cream/85 backdrop-blur-sm shadow-soft'
        }`}
      >
        <a
          href="#hero"
          className="flex items-center gap-2 font-editorial font-bold text-lg sm:text-xl text-charcoal group"
        >
          <span className="w-8 h-8 rounded-full bg-lavender border-2 border-charcoal flex items-center justify-center text-sm group-hover:rotate-12 transition-transform">
            K
          </span>
          <span>khushbu.</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-lavender text-charcoal border border-charcoal'
                      : 'text-charcoal-soft hover:text-charcoal hover:bg-yellow/60'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className="sticker-btn inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-yellow text-charcoal text-sm font-bold"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Say Hello
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden p-2 rounded-full border-2 border-charcoal bg-lavender text-charcoal"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden max-w-5xl mx-auto mt-3 p-4 rounded-3xl border-2 border-charcoal bg-cream shadow-playful"
          >
            <ul className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block px-4 py-2.5 rounded-2xl font-semibold text-charcoal hover:bg-lavender/60 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="sticker-btn flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-yellow font-bold text-charcoal"
                >
                  <Sparkles className="w-4 h-4" />
                  Say Hello
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
