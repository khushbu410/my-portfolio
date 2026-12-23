import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import { heroData } from '../data/portfolioData';
import { DeveloperIllustration, CodeDoodle, HeartDoodle, CurvedArrowDoodle } from '../components/Doodles';
import PolaroidCard from '../components/PolaroidCard';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 px-4 sm:px-6 overflow-hidden"
    >
      {/* Floating decorative blobs */}
      <div
        aria-hidden="true"
        className="absolute -top-12 -left-16 w-64 h-64 rounded-full bg-lavender/45 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 -right-20 w-72 h-72 rounded-full bg-pink/45 blur-3xl pointer-events-none"
      />

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-7 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-doodle text-4xl sm:text-6xl lg:text-7xl font-bold text-charcoal leading-[1.08]"
          >
            {heroData.heading}{' '}
            <span className="inline-block animate-wiggle origin-bottom-right">
              {heroData.emoji}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl md:text-2xl text-charcoal/90 leading-relaxed max-w-2xl font-medium"
          >
            {heroData.supportingText}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 font-doodle text-2xl sm:text-3xl text-charcoal-soft"
          >
            “{heroData.tagline}”
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href={heroData.primaryCta.href}
              className="sticker-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-lavender text-charcoal font-bold text-base"
            >
              {heroData.primaryCta.label}
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={heroData.secondaryCta.href}
              className="sticker-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-cream text-charcoal font-bold text-base hover:bg-pink/60"
            >
              <Mail className="w-4 h-4" />
              {heroData.secondaryCta.label}
            </a>
          </motion.div>

          {/* Cute floating hand-drawn arrow pointing to scroll */}
          <div className="hidden sm:flex items-center gap-3 mt-12 text-charcoal-soft">
            <motion.a
              href="#about"
              aria-label="Scroll down to About section"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-10 h-10 rounded-full border-2 border-charcoal bg-mint flex items-center justify-center shadow-playful-sm"
            >
              <ArrowDown className="w-4 h-4 text-charcoal" />
            </motion.a>
            <span className="font-doodle text-xl">scroll down to explore</span>
          </div>
        </div>

        {/* Right: Playful Polaroid & Floating Stickers */}
        <div className="lg:col-span-5 relative flex justify-center" data-scroll-polaroid>
          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-sm"
          >
            {/* Floating decorative doodles */}
            <CodeDoodle
              className="w-12 h-10 absolute -top-5 -left-5 z-20 animate-float-slow -rotate-6"
              color="#FFE89A"
            />
            <HeartDoodle
              className="w-9 h-9 absolute -bottom-4 -right-3 z-20 animate-float-medium rotate-6"
              color="#FFDCE5"
            />
            <CurvedArrowDoodle className="hidden sm:block w-16 h-12 absolute -left-14 bottom-12 z-20 -rotate-12" />

            <PolaroidCard caption={heroData.polaroidCaption} rotate="2deg">
              {heroData.profileImage ? (
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={heroData.profileImage}
                    alt="Khushbu portrait"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ) : (
                <div className="p-3 bg-gradient-to-br from-cream via-cream to-lavender/30">
                  <DeveloperIllustration />
                </div>
              )}
            </PolaroidCard>

            {/* Playful sticker badges */}
            <div className="flex flex-wrap justify-center gap-2.5 mt-6">
              {heroData.stickers.map((s) => (
                <span
                  key={s.text}
                  style={{ transform: `rotate(${s.rotate})` }}
                  className={`px-3.5 py-1 rounded-full border-2 border-charcoal ${s.bg} text-xs font-bold shadow-playful-sm`}
                >
                  {s.text}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
