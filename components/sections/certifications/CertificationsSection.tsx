'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';

type CertCategory = 'all' | 'cloud' | 'network' | 'programming';

type Certification = {
  id: number;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CertCategory, 'all'>;
  categoryLabel: string;
  image: string;
};

const certifications: Certification[] = [
  {
    id: 1,
    title: 'CCNA Switching, Routing, and Wireless',
    issuer: 'Cisco Networking Academy',
    date: '2025',
    category: 'network',
    categoryLabel: 'Networking',
    image: '/assets/certificate/CCNASRWEUpdate20250604-26-ottue7_page-0001.jpg',
  },
  {
    id: 2,
    title: 'Deployment Course - Beginner',
    issuer: 'Dicoding Indonesia',
    date: '2025',
    category: 'cloud',
    categoryLabel: 'Cloud & DevOps',
    image:
      '/assets/certificate/Sertifikat Deployment - Beginner - Untara Eka Saputra - 8PksNlJxsk_page-0001.jpg',
  },
  {
    id: 3,
    title: 'Database Course - Basic Level',
    issuer: 'ITBox',
    date: '2025',
    category: 'programming',
    categoryLabel: 'Database',
    image:
      '/assets/certificate/ITBox-Certificate_Database-Course-Level-Basic_Untara-Eka-Saputra_page-0001.jpg',
  },
  {
    id: 4,
    title: 'Web Penetration Testing',
    issuer: 'Cyber Academy',
    date: '2024',
    category: 'network',
    categoryLabel: 'Security',
    image:
      '/assets/certificate/Certificate-of-Completion-Web-Penetration-Testing_page-0001.jpg',
  },
  {
    id: 5,
    title: 'Programming Logic 101',
    issuer: 'Dicoding Indonesia',
    date: '2024',
    category: 'programming',
    categoryLabel: 'Programming',
    image:
      '/assets/certificate/sertifikat_course_302_4507453_061224135236_page-0001.jpg',
  },
  {
    id: 6,
    title: 'Dasar Cloud dan Gen AI di AWS',
    issuer: 'Dicoding Indonesia',
    date: '2021',
    category: 'cloud',
    categoryLabel: 'Cloud & AI',
    image:
      '/assets/certificate/sertifikat_course_251_4507453_210525110309_page-0001.jpg',
  },
];

const filterTabs: { id: CertCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'network', label: 'Network & Security' },
  { id: 'cloud', label: 'Cloud & DevOps' },
  { id: 'programming', label: 'Programming & DB' },
];

function SpotlightCertCard({
  cert,
  index,
  onSelect,
}: {
  cert: Certification;
  index: number;
  onSelect: (cert: Certification) => void;
}) {
  const [pointer, setPointer] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.button
      layout
      type='button'
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      onClick={() => onSelect(cert)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer((p) => ({ ...p, active: false }))}
      className='group relative text-left rounded-xl bg-[#111113] border border-zinc-800/80 hover:border-zinc-700/90 overflow-hidden transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-zinc-500'
    >
      {/* Cursor spotlight glow */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 transition-opacity duration-300 z-10'
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(220px circle at ${pointer.x}px ${pointer.y}px, rgba(228, 228, 231, 0.09), transparent 70%)`,
        }}
      />

      {/* Thumbnail */}
      <div className='relative aspect-[16/10] w-full overflow-hidden bg-zinc-900/80 border-b border-zinc-800/70'>
        <Image
          src={cert.image}
          alt={cert.title}
          fill
          sizes='(max-width: 640px) 100vw, (max-width: 768px) 50vw, 260px'
          className='object-cover object-top group-hover:scale-[1.04] transition-transform duration-500 ease-out opacity-90 group-hover:opacity-100'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-[#111113] via-transparent to-black/20 opacity-70' />

        {/* Top badge & expand indicator */}
        <div className='absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between z-10'>
          <span className='px-2 py-0.5 rounded-md text-[10px] font-mono bg-black/65 backdrop-blur-md border border-white/10 text-zinc-300'>
            {cert.categoryLabel}
          </span>
          <span className='p-1.5 rounded-md bg-black/65 backdrop-blur-md border border-white/10 text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity duration-200'>
            <Maximize2 className='h-3 w-3' />
          </span>
        </div>
      </div>

      {/* Content */}
      <div className='relative z-10 p-3.5'>
        <div className='flex items-center justify-between gap-2 mb-1.5 text-[11px] font-mono text-zinc-500'>
          <span className='truncate'>{cert.issuer}</span>
          <span className='inline-flex items-center gap-1 flex-shrink-0 text-zinc-400'>
            <Calendar className='h-2.5 w-2.5 text-zinc-500' />
            {cert.date}
          </span>
        </div>

        <h3 className='text-[13.5px] font-medium text-zinc-200 group-hover:text-white transition-colors line-clamp-2 leading-snug min-h-[2.4rem]'>
          {cert.title}
        </h3>
      </div>
    </motion.button>
  );
}

export default function CertificationsSection() {
  const [activeFilter, setActiveFilter] = useState<CertCategory>('all');
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const filteredCerts =
    activeFilter === 'all'
      ? certifications
      : certifications.filter((c) => c.category === activeFilter);

  const selectedIndex = selectedCert
    ? filteredCerts.findIndex((c) => c.id === selectedCert.id)
    : -1;

  const handleStep = (dir: -1 | 1) => {
    if (filteredCerts.length === 0 || selectedIndex === -1) return;
    const nextIndex =
      (selectedIndex + dir + filteredCerts.length) % filteredCerts.length;
    setSelectedCert(filteredCerts[nextIndex]);
  };

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
      if (e.key === 'ArrowLeft') handleStep(-1);
      if (e.key === 'ArrowRight') handleStep(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <section id='certifications' className='scroll-mt-20'>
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
            className='mb-8'
          >
            <div className='flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4'>
              <div>
                <h2 className='font-semibold tracking-tight text-[30px] text-zinc-100 mb-3'>
                  certifications
                </h2>
                <p className='text-sm text-zinc-500'>
                  Professional certifications that validate my expertise.
                </p>
              </div>

              {/* Compact Stats */}
              <div className='flex items-center gap-4 text-xs font-mono text-zinc-500'>
                <span className='inline-flex items-center gap-1.5 text-zinc-300'>
                  <Award className='h-3.5 w-3.5 text-zinc-500' />
                  {certifications.length} Credentials
                </span>
                <span className='w-px h-3.5 bg-zinc-800' />
                <span>2021 — 2025</span>
              </div>
            </div>

            {/* Filter Pills */}
            <div className='flex items-center gap-1.5 flex-wrap mt-6'>
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type='button'
                    onClick={() => setActiveFilter(tab.id)}
                    className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-zinc-100'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId='cert-filter-pill'
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                        className='absolute inset-0 rounded-full bg-zinc-800/80 border border-zinc-700/60'
                      />
                    )}
                    <span className='relative z-10'>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Bento Spotlight Grid */}
          <motion.div
            layout
            className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3'
          >
            <AnimatePresence mode='popLayout'>
              {filteredCerts.map((cert, index) => (
                <SpotlightCertCard
                  key={cert.id}
                  cert={cert}
                  index={index}
                  onSelect={setSelectedCert}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className='fixed inset-0 z-[110] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6'
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className='relative w-full max-w-3xl bg-[#111113] border border-zinc-800 rounded-xl overflow-hidden shadow-2xl shadow-black/60'
            >
              {/* Modal Top Bar */}
              <div className='flex items-center justify-between gap-4 px-4 py-3 border-b border-zinc-800/80'>
                <div className='min-w-0'>
                  <div className='flex items-center gap-2 text-[11px] font-mono text-zinc-500'>
                    <span>{selectedCert.issuer}</span>
                    <span>·</span>
                    <span>{selectedCert.date}</span>
                  </div>
                  <h3 className='text-sm sm:text-base font-medium text-zinc-100 truncate'>
                    {selectedCert.title}
                  </h3>
                </div>

                <div className='flex items-center gap-1.5 flex-shrink-0'>
                  <a
                    href={selectedCert.image}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-zinc-300 hover:text-white bg-zinc-800/70 hover:bg-zinc-700/70 border border-zinc-700/50 transition-colors'
                  >
                    <ExternalLink className='h-3.5 w-3.5' />
                    <span className='hidden sm:inline'>Open</span>
                  </a>
                  <button
                    type='button'
                    onClick={() => setSelectedCert(null)}
                    className='p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-colors cursor-pointer'
                    aria-label='Close modal'
                  >
                    <X className='h-4 w-4' />
                  </button>
                </div>
              </div>

              {/* Certificate Image Stage */}
              <div className='relative w-full aspect-[16/11] bg-zinc-950'>
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  fill
                  sizes='(max-width: 768px) 100vw, 768px'
                  className='object-contain p-3 sm:p-4'
                  priority
                />

                {filteredCerts.length > 1 && (
                  <>
                    <button
                      type='button'
                      onClick={() => handleStep(-1)}
                      aria-label='Previous certificate'
                      className='absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 hover:bg-black/90 border border-zinc-700/60 text-zinc-200 transition-colors cursor-pointer'
                    >
                      <ChevronLeft className='h-4 w-4' />
                    </button>
                    <button
                      type='button'
                      onClick={() => handleStep(1)}
                      aria-label='Next certificate'
                      className='absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 hover:bg-black/90 border border-zinc-700/60 text-zinc-200 transition-colors cursor-pointer'
                    >
                      <ChevronRight className='h-4 w-4' />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
