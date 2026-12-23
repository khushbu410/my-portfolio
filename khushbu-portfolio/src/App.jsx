import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import MarqueeStrip from './components/MarqueeStrip';
import ScrollSection from './components/ScrollSection';
import SectionDots from './components/SectionDots';
import Hero from './sections/Hero';
import About from './sections/About';
import Interests from './sections/Interests';
import Toolkit from './sections/Toolkit';
import Philosophy from './sections/Philosophy';
import Projects from './sections/Projects';
import Journey from './sections/Journey';
import BeyondCoding from './sections/BeyondCoding';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);
  const [showFloatingTop, setShowFloatingTop] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Subtle GSAP ScrollTrigger parallax on Hero Polaroid
    const ctx = gsap.context(() => {
      const polaroid = document.querySelector('[data-scroll-polaroid]');
      if (polaroid) {
        gsap.to(polaroid, {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }
    });

    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const targetId = anchor.getAttribute('href');
      if (targetId && targetId.length > 1) {
        const el = document.querySelector(targetId);
        if (el) {
          e.preventDefault();
          lenis.scrollTo(el, { offset: -64 });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      ctx.revert();
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-cream text-charcoal">
        <ScrollProgress />
        <Navbar />
        <SectionDots />

        <main className="flex-1">
          <Hero />
          <MarqueeStrip />
          <ScrollSection>
            <About />
          </ScrollSection>
          <ScrollSection>
            <Interests />
          </ScrollSection>
          <ScrollSection>
            <Toolkit />
          </ScrollSection>
          <ScrollSection>
            <Philosophy />
          </ScrollSection>
          <ScrollSection>
            <Projects />
          </ScrollSection>
          <ScrollSection>
            <Journey />
          </ScrollSection>
          <ScrollSection>
            <BeyondCoding />
          </ScrollSection>
          <ScrollSection>
            <Contact />
          </ScrollSection>
        </main>

        <Footer onBackToTop={scrollToTop} />

        {/* Floating Back-to-Top Button */}
        {showFloatingTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="sticker-btn fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-yellow flex items-center justify-center"
          >
            <ArrowUp className="w-5 h-5 text-charcoal" />
          </button>
        )}
      </div>
    </MotionConfig>
  );
}
