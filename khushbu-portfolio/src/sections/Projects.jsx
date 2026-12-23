import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import { ProjectIllustration } from '../components/Doodles';
import ProjectModal from '../components/ProjectModal';

function StackedProjectCard({ project, idx, total, progress, onSelect }) {
  const isEven = idx % 2 === 0;
  const rangeStart = idx / total;
  const targetScale = 1 - (total - idx - 1) * 0.025;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div
      className="lg:sticky"
      style={{
        top: `calc(88px + ${idx * 16}px)`,
        zIndex: idx + 1,
      }}
    >
      <motion.article
        style={{ scale }}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="sticker-card group rounded-3xl bg-white overflow-hidden origin-top"
      >
        <div className="grid lg:grid-cols-12 items-stretch">
          {/* Illustration Panel */}
          <div
            className={`lg:col-span-5 p-6 sm:p-8 flex items-center justify-center border-b-2 lg:border-b-0 border-charcoal ${
              project.accentColor
            }/55 ${
              isEven
                ? 'lg:border-r-2 lg:order-1'
                : 'lg:border-l-2 lg:order-2'
            }`}
          >
            <div className="w-full max-w-xs transform group-hover:scale-105 transition-transform duration-300">
              <ProjectIllustration type={project.illustrationType} />
            </div>
          </div>

          {/* Content Panel */}
          <div
            className={`lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between ${
              isEven ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span
                  className={`px-3.5 py-1 rounded-full text-xs font-bold border border-charcoal ${project.accentColor}`}
                >
                  {project.category}
                </span>
                <span className="font-doodle text-lg text-charcoal-soft">
                  0{idx + 1} / 0{total}
                </span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-charcoal mb-3">
                {project.title}
              </h3>

              <p className="text-base text-charcoal-soft leading-relaxed mb-5">
                {project.description}
              </p>

              {/* Preview top 4 features */}
              <ul className="grid sm:grid-cols-2 gap-2 mb-6">
                {project.features.slice(0, 4).map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-sm text-charcoal/90"
                  >
                    <Check className="w-4 h-4 text-charcoal shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-charcoal/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-cream border border-charcoal/25 text-charcoal"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onSelect(project)}
                className="sticker-btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-yellow text-charcoal text-sm font-bold shrink-0"
              >
                Explore Details
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const stackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  const total = projectsData.projects.length;

  return (
    <section id="projects" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={projectsData.eyebrow}
          title={projectsData.heading}
          subtitle={projectsData.subtitle}
          squiggleColor="#DCD4FF"
        />

        <div ref={stackRef} className="space-y-8 lg:space-y-12 pb-6">
          {projectsData.projects.map((project, idx) => (
            <StackedProjectCard
              key={project.id}
              project={project}
              idx={idx}
              total={total}
              progress={scrollYProgress}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
