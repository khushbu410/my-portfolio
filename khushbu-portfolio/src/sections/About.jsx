import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Code2, Sparkles } from 'lucide-react';
import { aboutData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import PolaroidCard from '../components/PolaroidCard';
import ScrollRevealText from '../components/ScrollRevealText';
import TiltCard from '../components/TiltCard';
import { CoffeeDoodle } from '../components/Doodles';

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={aboutData.eyebrow}
          title={aboutData.heading}
          squiggleColor="#DCD4FF"
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Story & conversational paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="p-6 sm:p-8 rounded-3xl border-2 border-charcoal bg-white/85 shadow-playful space-y-4">
              {aboutData.paragraphs.map((para, idx) => (
                <ScrollRevealText
                  key={idx}
                  text={para}
                  className="text-base sm:text-lg text-charcoal leading-relaxed"
                />
              ))}
            </div>

            {/* Highlight pills */}
            <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
              {aboutData.highlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className={`p-4 rounded-2xl border-2 border-charcoal ${item.color} shadow-playful-sm`}
                >
                  <p className="font-bold text-charcoal text-base">{item.label}</p>
                  <p className="text-sm text-charcoal/80 mt-0.5">{item.note}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Playful Polaroid Story Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <CoffeeDoodle
              className="w-11 h-11 absolute -top-5 right-6 z-20 animate-float-slow rotate-6"
              color="#D9F2E6"
            />
            <TiltCard maxTilt={6} className="w-full max-w-sm">
              <PolaroidCard
                caption={aboutData.polaroid.caption}
                rotate="-2.5deg"
                className="w-full"
              >
              {aboutData.polaroid.image ? (
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={aboutData.polaroid.image}
                    alt={aboutData.polaroid.caption}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ) : (
                <div className="p-6 bg-pink/35 flex flex-col items-center justify-center text-center min-h-[260px] space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-12 h-12 rounded-2xl bg-yellow border-2 border-charcoal flex items-center justify-center shadow-playful-sm">
                      <Code2 className="w-6 h-6 text-charcoal" />
                    </span>
                    <span className="w-12 h-12 rounded-2xl bg-lavender border-2 border-charcoal flex items-center justify-center shadow-playful-sm">
                      <Sparkles className="w-6 h-6 text-charcoal" />
                    </span>
                    <span className="w-12 h-12 rounded-2xl bg-mint border-2 border-charcoal flex items-center justify-center shadow-playful-sm">
                      <Coffee className="w-6 h-6 text-charcoal" />
                    </span>
                  </div>
                  <p className="font-editorial text-xl font-semibold text-charcoal max-w-xs">
                    ~2 years turning complex ERP &amp; AI ideas into friendly software
                  </p>
                  <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-charcoal text-xs font-bold">
                    {aboutData.polaroid.note}
                  </span>
                </div>
              )}
              </PolaroidCard>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
