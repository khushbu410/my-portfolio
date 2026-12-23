import React from 'react';
import { motion } from 'framer-motion';
import { SquiggleDoodle } from './Doodles';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  squiggleColor = '#FFB8CA',
}) {
  const alignmentClasses =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-2xl mb-12 md:mb-16 ${alignmentClasses}`}
    >
      {eyebrow && (
        <span className="font-doodle text-2xl md:text-3xl text-charcoal-soft tracking-wide mb-1">
          ~ {eyebrow} ~
        </span>
      )}
      <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal tracking-tight leading-tight">
        {title}
      </h2>
      <SquiggleDoodle className="w-28 h-4 mt-3" color={squiggleColor} />
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-charcoal-soft leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
