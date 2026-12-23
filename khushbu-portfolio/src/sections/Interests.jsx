import React from 'react';
import { motion } from 'framer-motion';
import {
  Workflow,
  Sparkles,
  Terminal,
  PlugZap,
  Bot,
  Lightbulb,
} from 'lucide-react';
import { interestsData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import TiltCard from '../components/TiltCard';

const iconMap = {
  Workflow,
  Sparkles,
  Terminal,
  PlugZap,
  Bot,
  Lightbulb,
};

export default function Interests() {
  return (
    <section id="interests" className="py-20 sm:py-28 px-4 sm:px-6 bg-cream-dark/55">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={interestsData.eyebrow}
          title={interestsData.heading}
          subtitle={interestsData.subtitle}
          align="center"
          squiggleColor="#FFE89A"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {interestsData.items.map((item, idx) => {
            const Icon = iconMap[item.icon] || Sparkles;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <TiltCard maxTilt={6} className="h-full">
                  <article className="sticker-card group rounded-3xl bg-white p-6 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div
                          className={`w-13 h-13 p-3 rounded-2xl border-2 border-charcoal ${item.bg} group-hover:rotate-6 transition-transform duration-300`}
                        >
                          <Icon className="w-6 h-6 text-charcoal" />
                        </div>
                        <span className="font-doodle text-lg px-3 py-0.5 rounded-full bg-cream border border-charcoal/25 text-charcoal-soft">
                          {item.sticker}
                        </span>
                      </div>

                      <h3 className="font-editorial text-xl font-bold text-charcoal mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-charcoal-soft leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
