import React from 'react';
import { motion } from 'framer-motion';
import {
  Server,
  Palette,
  Database,
  BrainCircuit,
  Share2,
  Wrench,
} from 'lucide-react';
import { toolkitData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';

const iconMap = {
  Server,
  Palette,
  Database,
  BrainCircuit,
  Share2,
  Wrench,
};

export default function Toolkit() {
  return (
    <section id="toolkit" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={toolkitData.eyebrow}
          title={toolkitData.heading}
          subtitle={toolkitData.subtitle}
          squiggleColor="#9EE0C1"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {toolkitData.categories.map((cat, idx) => {
            const Icon = iconMap[cat.icon] || Wrench;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="sticker-card rounded-3xl bg-white p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`w-11 h-11 rounded-2xl border-2 border-charcoal ${cat.color} flex items-center justify-center`}
                  >
                    <Icon className="w-5 h-5 text-charcoal" />
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-charcoal">
                    {cat.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-full text-sm font-semibold bg-cream border border-charcoal/25 text-charcoal hover:bg-yellow/70 hover:border-charcoal transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
