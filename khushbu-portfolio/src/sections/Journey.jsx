import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { journeyData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';

export default function Journey() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="journey" className="py-20 sm:py-28 px-4 sm:px-6 bg-cream-dark/55">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          eyebrow={journeyData.eyebrow}
          title={journeyData.heading}
          subtitle={journeyData.subtitle}
          align="center"
          squiggleColor="#FFE89A"
        />

        <div
          ref={timelineRef}
          className="relative pl-6 sm:pl-10 border-l-2 border-dashed border-charcoal/25 space-y-8"
        >
          {/* Animated scroll-drawn solid progress line */}
          <motion.div
            aria-hidden="true"
            style={{ height: lineHeight }}
            className="absolute -left-[2px] top-0 w-[3px] bg-charcoal rounded-full origin-top"
          />
          {journeyData.milestones.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-[35px] sm:-left-[51px] top-5 w-5 h-5 rounded-full border-2 border-charcoal ${item.color} shadow-playful-sm`}
              />

              <div className="sticker-card rounded-3xl bg-white p-5 sm:p-6">
                <span
                  className={`inline-block px-3 py-0.5 rounded-full text-xs font-bold border border-charcoal ${item.color} mb-2.5`}
                >
                  {item.period}
                </span>
                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-charcoal mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-charcoal-soft leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
