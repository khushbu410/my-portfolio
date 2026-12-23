import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { philosophyData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-20 sm:py-28 px-4 sm:px-6 bg-lavender/25">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={philosophyData.eyebrow}
          title={philosophyData.heading}
          subtitle={philosophyData.subtitle}
          align="center"
          squiggleColor="#FFB8CA"
        />

        <div className="relative grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* Dashed connector line on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-14 left-[18%] right-[18%] border-t-2 border-dashed border-charcoal/35 z-0"
          />

          {philosophyData.steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="relative z-10 flex flex-col"
            >
              <div className="sticker-card rounded-3xl bg-white p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl border-2 border-charcoal ${step.bg} font-editorial text-2xl font-bold text-charcoal shadow-playful-sm`}
                    >
                      {step.number}
                    </span>

                    {idx < philosophyData.steps.length - 1 && (
                      <ArrowRight className="w-5 h-5 text-charcoal/40 md:hidden" />
                    )}
                  </div>

                  <h3 className="font-editorial text-2xl font-bold text-charcoal mb-3">
                    {step.number} — {step.title}
                  </h3>
                  <p className="text-base text-charcoal-soft leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <p className="font-doodle text-xl text-charcoal-soft mt-6 pt-3 border-t border-dashed border-charcoal/15">
                  ✦ {step.doodleNote}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
