import React from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { beyondCodingData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import PolaroidCard from '../components/PolaroidCard';
import TiltCard from '../components/TiltCard';

export default function BeyondCoding() {
  return (
    <section id="beyond" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={beyondCodingData.eyebrow}
          title={beyondCodingData.heading}
          subtitle={beyondCodingData.subtitle}
          align="center"
          squiggleColor="#FFB8CA"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-2">
          {beyondCodingData.cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <TiltCard maxTilt={5}>
                <PolaroidCard caption={card.sticker} rotate={card.rotate}>
                {card.image ? (
                  <div className="h-[260px] w-full overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ) : (
                  <div
                    className={`${card.bg}/50 p-5 h-[260px] flex flex-col justify-between text-center`}
                  >
                    <div className="w-11 h-11 mx-auto rounded-full bg-white border-2 border-charcoal flex items-center justify-center shadow-playful-sm">
                      <Camera className="w-5 h-5 text-charcoal" />
                    </div>

                    <div className="my-3">
                      <h3 className="font-editorial text-lg font-bold text-charcoal mb-1.5">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-charcoal-soft leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/55 border border-dashed border-charcoal/30 rounded-full py-1 px-2.5 bg-white/60">
                      {card.placeholderLabel}
                    </span>
                  </div>
                )}
                </PolaroidCard>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
