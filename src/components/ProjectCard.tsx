import { motion } from 'framer-motion';
import type { ProjectEntry } from '../types';

interface Props {
  project: ProjectEntry;
  index: number;
}

export default function ProjectCard({ project, index }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative cursor-default overflow-hidden rounded-2xl border border-white/5 bg-deep-900/50 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-neon-cyan/30 hover:shadow-xl hover:shadow-neon-cyan/10 sm:p-8"
    >
      <div className="absolute top-0 right-0 z-10 rounded-bl-2xl bg-gradient-to-br from-neon-cyan/20 to-neon-violet/20 px-4 py-2 transition-all duration-300 group-hover:from-neon-cyan/30 group-hover:to-neon-violet/30">
        <span className="text-lg font-bold text-neon-cyan">{project.data.impactMetric}</span>
        <span className="ml-1.5 text-xs text-slate-400">{project.data.impactLabel}</span>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {project.data.tags.map((tag: string) => (
          <span key={tag} className="cursor-default rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-slate-400 ring-1 ring-white/10 transition-all duration-300 hover:bg-white/10 hover:text-slate-200">
            {tag}
          </span>
        ))}
      </div>

      <h3 className="mb-2 text-xl font-semibold text-white transition-colors duration-300 group-hover:text-neon-cyan">
        {project.data.title}
      </h3>
      <p className="mb-6 text-sm leading-relaxed text-slate-400">
        {project.data.description}
      </p>

      <div className="flex items-center gap-3">
        <a
          href={project.data.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-neon-cyan/30 hover:bg-neon-cyan/10 hover:text-neon-cyan hover:shadow-lg hover:shadow-neon-cyan/10 focus-visible:ring-2 focus-visible:ring-neon-cyan"
        >
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
          Source
        </a>
        {project.data.demoUrl && (
          <a
            href={project.data.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-neon-cyan to-neon-violet px-4 py-2 text-xs font-medium text-white transition-all duration-300 hover:scale-105 hover:opacity-90 hover:shadow-lg hover:shadow-neon-cyan/20 focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            Live Demo
          </a>
          
        )}
        {project.data.blogUrl && (
          <a
            href={project.data.blogUrl}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-400 to-teal-500 px-4 py-2 text-xs font-medium text-white transition-all duration-300 hover:scale-105 hover:opacity-90 hover:shadow-lg hover:shadow-emerald-400/20 focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Blog
          </a>
        )}
        {project.data.researchUrl && (
          <a
            href={project.data.researchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-neon-cyan/40 bg-neon-cyan/10 px-4 py-2 text-xs font-medium text-neon-cyan backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-neon-cyan/20 hover:shadow-lg hover:shadow-neon-cyan/20 focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Research Paper
          </a>
        )}
      </div>
    </motion.article>
  );
}
