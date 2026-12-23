import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useMotionValue,
  useAnimationFrame,
} from 'framer-motion';

const items = [
  'Odoo 16–19',
  'Python & FastAPI',
  'AI & LLM Agents',
  'RAG Pipelines',
  'REST API Integrations',
  'PostgreSQL',
  'Smart Chatbots',
  'Custom ERP Modules',
];

export default function MarqueeStrip() {
  const track = [...items, ...items, ...items];
  const baseX = useMotionValue(0);
  const isHovered = useRef(false);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });

  const velocityFactor = useTransform(smoothVelocity, [-1200, 0, 1200], [-2.5, 0, 2.5], {
    clamp: true,
  });

  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    if (isHovered.current) return;
    const vf = velocityFactor.get();
    if (vf < -0.2) directionRef.current = -1;
    else if (vf > 0.2) directionRef.current = 1;

    // Smooth continuous drift + scroll velocity boost
    const moveBy = directionRef.current * (delta / 1000) * (1.8 + Math.abs(vf) * 2.2);
    let next = baseX.get() - moveBy;
    if (next <= -33.333) next += 33.333;
    if (next > 0) next -= 33.333;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div
      aria-hidden="true"
      onMouseEnter={() => {
        isHovered.current = true;
      }}
      onMouseLeave={() => {
        isHovered.current = false;
      }}
      className="relative py-3.5 border-y-2 border-charcoal bg-yellow/85 overflow-hidden select-none"
    >
      <motion.div
        style={{ x }}
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {track.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-8 font-editorial font-semibold text-base sm:text-lg text-charcoal tracking-wide"
          >
            <span>{item}</span>
            <span className="font-doodle text-2xl text-charcoal/70">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
