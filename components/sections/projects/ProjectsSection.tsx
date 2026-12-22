'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  ExternalLink,
  ArrowUpRight,
  Maximize2,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type Project = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  imageSrc: string;
  displayUrl: string;
  glow: string;
  sourceCodeUrl?: string;
  liveDemoUrl?: string;
};

const projects: Project[] = [
  {
    id: 'geosiaga',
    index: '01',
    title: 'GeoSiaga',
    subtitle: 'Pantau dan Tanggapi Bencana Secara Real-Time',
    description:
      'Platform digital untuk monitoring, pelaporan, dan koordinasi tanggap bencana. Wujudkan Indonesia yang lebih siap dan tanggap terhadap bencana.',
    tags: ['Laravel', 'MySQL', 'React'],
    imageSrc: '/assets/project/geosiaga.png',
    displayUrl: 'github.com/codewithun/GeoSiaga',
    glow: '#38bdf8',
    sourceCodeUrl: 'https://github.com/codewithun/GeoSiaga',
  },
  {
    id: 'flexy-pos',
    index: '02',
    title: 'Flexy POS',
    subtitle: 'Point of Sale System for Retail Businesses',
    description:
      'Sistem kasir digital dengan fitur lengkap seperti pembayaran, penjualan, dan inventory management.',
    tags: ['Flutter', 'Laravel', 'MySQL'],
    imageSrc: '/assets/project/flexy.png',
    displayUrl: 'github.com/codewithun/Flexy',
    glow: '#34d399',
    sourceCodeUrl: 'https://github.com/codewithun/Flexy',
  },
  {
    id: 'mitra-karya',
    index: '03',
    title: 'Mitra Karya Dashboard',
    subtitle: 'Recruitment Monitoring & Management',
    description:
      'Sistem dashboard untuk memonitoring dan mengelola pekerjaan, psikotes, dan pengumuman pekerjaan di Mitra Karya Group yang dibuat secara kolaborasi.',
    tags: ['PHP', 'MySQL', 'Laravel', 'React'],
    imageSrc: '/assets/project/mitrakarya.png',
    displayUrl: 'github.com/codewithwan/eRecruitment-Laravel',
    glow: '#a78bfa',
    sourceCodeUrl: 'https://github.com/codewithwan/eRecruitment-Laravel',
  },
];

function BrowserPreview({
  project,
  className = '',
}: {
  project: Project;
  className?: string;
}) {
  return (
    <div
      className={`rounded-lg bg-zinc-950/90 border border-zinc-800/80 group-hover:border-zinc-700/80 overflow-hidden transition-colors duration-300 ${className}`}
    >
      {/* Minimalist Browser Chrome */}
      <div className='flex items-center justify-between px-3 py-2 bg-zinc-900/70 border-b border-zinc-800/70'>
        <div className='flex items-center gap-1.5'>
          <span className='w-2 h-2 rounded-full bg-zinc-700/80' />
          <span className='w-2 h-2 rounded-full bg-zinc-700/80' />
          <span className='w-2 h-2 rounded-full bg-zinc-700/80' />
        </div>

        <div className='flex items-center gap-1.5 px-2 py-0.5 rounded bg-zinc-950/80 border border-zinc-800/70 font-mono text-[10px] text-zinc-400 max-w-[180px] truncate'>
          {project.liveDemoUrl && (
            <span className='w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0' />
          )}
          <span className='truncate'>{project.displayUrl}</span>
        </div>

        <Maximize2 className='h-3 w-3 text-zinc-600 group-hover:text-zinc-300 transition-colors' />
      </div>

      {/* Screenshot */}
      <div className='relative aspect-[16/10] w-full overflow-hidden bg-zinc-900'>
        <Image
          src={project.imageSrc}
          alt={`${project.title} screenshot`}
          fill
          sizes='(max-width: 768px) 100vw, 420px'
          className='object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent' />
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  featured,
  index,
  registerRef,
  onInspect,
}: {
  project: Project;
  featured: boolean;
  index: number;
  registerRef: (id: string, el: HTMLDivElement | null) => void;
  onInspect: (project: Project) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      ref={(el) => registerRef(project.id, el)}
      onClick={() => onInspect(project)}
      role='button'
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onInspect(project);
        }
      }}
      className={`group relative rounded-xl p-px bg-zinc-800/60 overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-zinc-500 ${
        featured ? 'md:col-span-2' : 'md:col-span-1'
      }`}
      style={{
        backgroundImage:
          'radial-gradient(280px circle at var(--x, -999px) var(--y, -999px), rgba(244, 244, 245, 0.4), rgba(39, 39, 42, 0.6) 65%)',
      }}
    >
      {/* Inner Card Surface */}
      <div className='relative h-full rounded-[11px] bg-gradient-to-b from-[#131316] to-[#0c0c0e] p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] overflow-hidden'>
        {/* Synced Surface Spotlight */}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0'
          style={{
            background:
              'radial-gradient(260px circle at var(--x, -999px) var(--y, -999px), rgba(255, 255, 255, 0.045), transparent 70%)',
          }}
        />

        {/* Ambient Glow on Hover */}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500'
          style={{ backgroundColor: project.glow }}
        />

        <div
          className={`relative z-10 h-full ${
            featured
              ? 'grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 items-center'
              : 'flex flex-col justify-between gap-4'
          }`}
        >
          {/* Preview Frame */}
          <div className={featured ? 'md:col-span-7' : ''}>
            <BrowserPreview project={project} />
          </div>

          {/* Info Column */}
          <div
            className={`flex flex-col justify-between h-full ${
              featured ? 'md:col-span-5 py-1' : 'flex-1'
            }`}
          >
            <div>
              {/* Meta Header */}
              <div className='flex items-center justify-between gap-2 mb-2'>
                <div className='flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500'>
                  <span className='text-zinc-600'>{project.index}</span>
                  <span className='text-zinc-700'>//</span>
                  <span className='text-zinc-400'>
                    {featured ? 'Featured' : 'Project'}
                  </span>
                </div>

                {project.liveDemoUrl && (
                  <span className='inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-400'>
                    <span className='w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse' />
                    Live
                  </span>
                )}
              </div>

              <h3 className='text-base font-semibold text-zinc-100 group-hover:text-white transition-colors'>
                {project.title}
              </h3>
              <p className='text-xs text-zinc-400 mt-0.5 mb-2.5'>
                {project.subtitle}
              </p>

              <p
                className={`text-[13px] text-zinc-500 leading-relaxed mb-4 ${
                  featured ? 'line-clamp-3' : 'line-clamp-2'
                }`}
              >
                {project.description}
              </p>
            </div>

            <div className='space-y-3'>
              {/* Tags */}
              <div className='flex flex-wrap gap-1.5'>
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className='px-2 py-0.5 rounded-md text-[10.5px] font-mono bg-zinc-900/90 text-zinc-400 border border-zinc-800/80'
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Bar */}
              <div className='flex items-center justify-between pt-2.5 border-t border-zinc-800/60'>
                <div className='flex items-center gap-2'>
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      onClick={(e) => e.stopPropagation()}
                      className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-zinc-100 text-zinc-900 hover:bg-white transition-colors'
                    >
                      <ExternalLink className='h-3 w-3' />
                      Live Demo
                    </a>
                  )}
                  {project.sourceCodeUrl && (
                    <a
                      href={project.sourceCodeUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      onClick={(e) => e.stopPropagation()}
                      className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-zinc-900 text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-700 transition-colors'
                    >
                      <Github className='h-3 w-3' />
                      Code
                    </a>
                  )}
                </div>

                <span className='inline-flex items-center gap-1 text-[11px] font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors'>
                  Details
                  <ArrowUpRight className='h-3 w-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform' />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const registerRef = (id: string, el: HTMLDivElement | null) => {
    if (el) {
      cardRefs.current.set(id, el);
    } else {
      cardRefs.current.delete(id);
    }
  };

  const handleGridMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    cardRefs.current.forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--y', `${e.clientY - rect.top}px`);
    });
  };

  const handleGridMouseLeave = () => {
    cardRefs.current.forEach((card) => {
      card.style.setProperty('--x', '-999px');
      card.style.setProperty('--y', '-999px');
    });
  };

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id='projects' className='scroll-mt-20'>
      <div className='relative w-full max-w-3xl mx-auto'>
        {/* Corner Accents for the Section */}
        <div className='absolute top-0 left-0 w-2 h-2 border-t-[1.5px] border-l-[1.5px] border-zinc-500 z-20 pointer-events-none' />
        <div className='absolute top-0 right-0 w-2 h-2 border-t-[1.5px] border-r-[1.5px] border-zinc-500 z-20 pointer-events-none' />
        <div className='absolute bottom-0 left-0 w-2 h-2 border-b-[1.5px] border-l-[1.5px] border-zinc-500 z-20 pointer-events-none' />
        <div className='absolute bottom-0 right-0 w-2 h-2 border-b-[1.5px] border-r-[1.5px] border-zinc-500 z-20 pointer-events-none' />

        <div className='p-4'>
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className='mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4'
          >
            <div>
              <h2 className='font-semibold tracking-tight text-[30px] text-zinc-100 mb-3'>
                projects
              </h2>
              <p className='text-sm text-zinc-500'>
                Selected works showcasing my approach to problem solving.
              </p>
            </div>

            <span className='font-mono text-xs text-zinc-500'>
              {projects.length} Featured Works
            </span>
          </motion.div>

          {/* Asymmetric Bento Spotlight Grid */}
          <div
            onMouseMove={handleGridMouseMove}
            onMouseLeave={handleGridMouseLeave}
            className='grid grid-cols-1 md:grid-cols-2 gap-3'
          >
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={index === 0}
                index={index}
                registerRef={registerRef}
                onInspect={setSelectedProject}
              />
            ))}
          </div>

          {/* View More */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className='text-center mt-8'
          >
            <a
              href='https://github.com/codewithun'
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm text-zinc-400 hover:text-zinc-200 bg-[#111113] border border-zinc-800 hover:border-zinc-700 transition-all duration-300'
            >
              <Github className='h-3.5 w-3.5' />
              View more on GitHub
              <ArrowUpRight className='h-3 w-3' />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Project Inspect Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className='fixed inset-0 z-[110] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6'
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className='relative w-full max-w-2xl bg-[#111113] border border-zinc-800 rounded-xl overflow-hidden shadow-2xl shadow-black/60'
            >
              {/* Modal Top Bar */}
              <div className='flex items-center justify-between gap-4 px-4 py-3 border-b border-zinc-800/80'>
                <div className='min-w-0'>
                  <div className='flex items-center gap-2 text-[11px] font-mono text-zinc-500'>
                    <span>{selectedProject.index}</span>
                    <span>·</span>
                    <span>{selectedProject.displayUrl}</span>
                  </div>
                  <h3 className='text-base font-semibold text-zinc-100 truncate'>
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type='button'
                  onClick={() => setSelectedProject(null)}
                  className='p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-colors cursor-pointer'
                  aria-label='Close modal'
                >
                  <X className='h-4 w-4' />
                </button>
              </div>

              {/* Preview Image */}
              <div className='relative w-full aspect-[16/10] bg-zinc-950 border-b border-zinc-800/80'>
                <Image
                  src={selectedProject.imageSrc}
                  alt={`${selectedProject.title} preview`}
                  fill
                  sizes='(max-width: 768px) 100vw, 672px'
                  className='object-cover object-top'
                  priority
                />
              </div>

              {/* Details */}
              <div className='p-5'>
                <p className='text-xs font-medium text-zinc-300 mb-1.5'>
                  {selectedProject.subtitle}
                </p>
                <p className='text-sm text-zinc-400 leading-relaxed mb-4'>
                  {selectedProject.description}
                </p>

                <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-zinc-800/80'>
                  <div className='flex flex-wrap gap-1.5'>
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className='px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-900 text-zinc-300 border border-zinc-800'
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className='flex items-center gap-2 flex-shrink-0'>
                    {selectedProject.liveDemoUrl && (
                      <a
                        href={selectedProject.liveDemoUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-100 text-zinc-900 hover:bg-white transition-colors'
                      >
                        <ExternalLink className='h-3.5 w-3.5' />
                        Live Demo
                      </a>
                    )}
                    {selectedProject.sourceCodeUrl && (
                      <a
                        href={selectedProject.sourceCodeUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-900 text-zinc-200 hover:text-white border border-zinc-700/70 hover:border-zinc-600 transition-colors'
                      >
                        <Github className='h-3.5 w-3.5' />
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
