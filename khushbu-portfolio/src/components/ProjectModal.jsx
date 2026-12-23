import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Layers } from 'lucide-react';
import { ProjectIllustration } from './Doodles';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border-2 border-charcoal bg-cream shadow-playful-lg p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 w-10 h-10 rounded-full border-2 border-charcoal bg-pink flex items-center justify-center hover:scale-105 transition-transform"
            >
              <X className="w-5 h-5 text-charcoal" />
            </button>

            <span
              className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold border border-charcoal ${project.accentColor} mb-3`}
            >
              {project.category}
            </span>

            <h3
              id="project-modal-title"
              className="font-editorial text-2xl sm:text-3xl font-bold text-charcoal pr-10"
            >
              {project.title}
            </h3>

            <p className="font-doodle text-xl text-charcoal-soft mt-1">
              {project.roleNote}
            </p>

            <div className={`my-6 p-4 rounded-2xl border-2 border-charcoal ${project.accentColor}/50`}>
              <div className="max-w-sm mx-auto">
                <ProjectIllustration type={project.illustrationType} />
              </div>
            </div>

            <p className="text-base text-charcoal leading-relaxed">
              {project.description}
            </p>

            <div className="mt-6">
              <h4 className="flex items-center gap-2 font-bold text-sm uppercase tracking-wider text-charcoal mb-3">
                <Layers className="w-4 h-4" />
                Key Features
              </h4>
              <ul className="grid sm:grid-cols-2 gap-2.5">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 border border-charcoal/15 text-sm text-charcoal"
                  >
                    <CheckCircle2 className="w-4 h-4 text-charcoal shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-charcoal/15">
              <h4 className="font-bold text-sm uppercase tracking-wider text-charcoal mb-2.5">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-white border border-charcoal text-charcoal"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
