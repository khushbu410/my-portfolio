import React from 'react';
import { motion } from 'framer-motion';

export default function PolaroidCard({
  children,
  caption,
  rotate = '-2deg',
  bg = 'bg-white',
  className = '',
}) {
  return (
    <motion.div
      whileHover={{ rotate: '0deg', scale: 1.03, y: -4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      style={{ transform: `rotate(${rotate})` }}
      className={`washi-tape ${bg} p-3 sm:p-4 pb-6 rounded-2xl border-2 border-charcoal shadow-polaroid ${className}`}
    >
      <div className="overflow-hidden rounded-xl border border-charcoal/15 bg-cream">
        {children}
      </div>
      {caption && (
        <p className="font-doodle text-xl sm:text-2xl text-charcoal text-center mt-3 leading-snug">
          {caption}
        </p>
      )}
    </motion.div>
  );
}
