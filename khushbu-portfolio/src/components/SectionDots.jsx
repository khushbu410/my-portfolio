import React, { useEffect, useState } from 'react';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'interests', label: 'Interests' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'beyond', label: 'Beyond' },
  { id: 'contact', label: 'Contact' },
];

export default function SectionDots() {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const observers = [];
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <nav
      aria-label="Section progress navigation"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col gap-3 p-2.5 rounded-full bg-cream/85 backdrop-blur-sm border-2 border-charcoal shadow-playful-sm"
    >
      {sections.map(({ id, label }) => {
        const isActive = activeId === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={`Jump to ${label}`}
            className="group relative flex items-center justify-center"
          >
            <span
              className={`block rounded-full border border-charcoal transition-all duration-300 ${
                isActive
                  ? 'w-3.5 h-3.5 bg-yellow scale-110'
                  : 'w-2.5 h-2.5 bg-lavender/70 group-hover:bg-pink'
              }`}
            />
            <span className="pointer-events-none absolute right-7 px-2.5 py-1 rounded-full bg-charcoal text-cream text-xs font-semibold opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all whitespace-nowrap">
              {label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
