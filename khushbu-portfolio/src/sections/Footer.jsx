import React from 'react';
import { ArrowUp } from 'lucide-react';
import { footerData } from '../data/portfolioData';

export default function Footer({ onBackToTop }) {
  return (
    <footer className="py-10 px-4 sm:px-6 border-t-2 border-charcoal/15 bg-cream-dark/40">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm sm:text-base font-medium text-charcoal text-center sm:text-left">
          {footerData.text}
        </p>

        <button
          type="button"
          onClick={onBackToTop}
          className="sticker-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-charcoal text-sm font-bold"
        >
          Back to top
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
