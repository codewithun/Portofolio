'use client';

import { motion } from 'framer-motion';
import { Check, Copy, Download, MapPin, Volume2 } from 'lucide-react';
import { useState } from 'react';

type SocialLink = {
  platform: 'github' | 'linkedin' | 'x';
  label: string;
  url: string;
};

const socialLinks: SocialLink[] = [
  {
    platform: 'github',
    label: 'GitHub',
    url: 'https://github.com/codewithun',
  },
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/untara-eka-saputra',
  },
  {
    platform: 'x',
    label: 'Instagram',
    url: 'https://www.instagram.com/untarasaputra/',
  },
];

const focusAreas = [
  { code: '01', label: 'Backend & REST APIs', dot: '#38bdf8' },
  { code: '02', label: 'Network Infrastructure', dot: '#34d399' },
  { code: '03', label: 'Data & Databases', dot: '#a78bfa' },
];

function SocialIcon({ link }: { link: SocialLink }) {
  const renderIcon = () => {
    switch (link.platform) {
      case 'github':
        return (
          <svg viewBox='0 0 24 24' className='w-[18px] h-[18px]' fill='currentColor'>
            <path d='M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z' />
          </svg>
        );
      case 'linkedin':
        return (
          <svg viewBox='0 0 24 24' className='w-[18px] h-[18px]' fill='currentColor'>
            <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
          </svg>
        );
      case 'x':
      default:
        return (
          <svg viewBox='0 0 24 24' className='w-[16px] h-[16px]' fill='currentColor'>
            <path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' />
          </svg>
        );
    }
  };

  return (
    <a
      href={link.url}
      target='_blank'
      rel='noopener noreferrer'
      className='inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#111113] border border-zinc-800/80 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-all duration-200'
      aria-label={link.label}
      title={link.label}
    >
      {renderIcon()}
    </a>
  );
}

export default function ProfileSection() {
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('untara337@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePronounce = () => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance('Untara Eka Saputra');
    utterance.lang = 'id-ID';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section id='profile'>
      <div className='relative w-full max-w-3xl mx-auto'>
        {/* Corner Accents for the Section */}
        <div className='absolute top-0 left-0 w-2 h-2 border-t-[1.5px] border-l-[1.5px] border-zinc-500 z-20 pointer-events-none' />
        <div className='absolute top-0 right-0 w-2 h-2 border-t-[1.5px] border-r-[1.5px] border-zinc-500 z-20 pointer-events-none' />
        <div className='absolute bottom-0 left-0 w-2 h-2 border-b-[1.5px] border-l-[1.5px] border-zinc-500 z-20 pointer-events-none' />
        <div className='absolute bottom-0 right-0 w-2 h-2 border-b-[1.5px] border-r-[1.5px] border-zinc-500 z-20 pointer-events-none' />

        <div className='pt-32 pb-6 px-4'>
          {/* Status & Location Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className='flex flex-wrap items-center gap-2.5 mb-5 font-mono text-[11px] text-zinc-400'
          >
            <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'>
              <span className='relative flex h-1.5 w-1.5'>
                <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75' />
                <span className='relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400' />
              </span>
              Open to work
            </span>
            <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111113] border border-zinc-800/80 text-zinc-400'>
              <MapPin className='h-3 w-3 text-zinc-500' />
              Tangerang, ID
            </span>
            <span className='text-zinc-500 hidden sm:inline'>
              · Informatics Engineering @ Polines
            </span>
          </motion.div>

          {/* Name & Pronunciation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className='flex items-center gap-3 mb-6'
          >
            <h1 className='font-bold text-[32px] sm:text-[36px] text-white tracking-tight leading-tight'>
              Untara Eka Saputra
            </h1>
            <button
              type='button'
              onClick={handlePronounce}
              className={`group flex items-center justify-center h-8 w-8 rounded-full border transition-all duration-200 cursor-pointer flex-shrink-0 ${
                isSpeaking
                  ? 'bg-zinc-700/80 border-zinc-500 text-white'
                  : 'bg-zinc-800/60 hover:bg-zinc-700/60 border-zinc-700/50 hover:border-zinc-600 text-zinc-500 hover:text-zinc-200'
              }`}
              title='Pronounce name'
              aria-label='Pronounce name'
            >
              <Volume2 className='h-4 w-4 group-hover:scale-110 transition-transform duration-150' />
            </button>
          </motion.div>

          {/* Modern High-Signal Bio */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className='mb-7 space-y-3.5 max-w-2xl'
          >
            <p className='text-[17px] sm:text-[18px] text-zinc-300 leading-[1.6]'>
              Backend-leaning{' '}
              <span className='text-white font-medium'>
                Informatics Engineering student
              </span>{' '}
              building{' '}
              <span className='text-white font-medium'>
                scalable APIs, reliable databases, and resilient systems
              </span>
              .
            </p>

            <p className='text-[15px] text-zinc-400 leading-[1.65]'>
              Working across{' '}
              <span className='text-zinc-200 font-medium'>Laravel</span>,{' '}
              <span className='text-zinc-200 font-medium'>Next.js</span>, and{' '}
              <span className='text-zinc-200 font-medium'>MySQL</span> to turn
              complex requirements into clean, well-structured software—backed by
              foundations in{' '}
              <span className='text-zinc-200 font-medium'>
                network engineering
              </span>{' '}
              and{' '}
              <span className='text-zinc-200 font-medium'>
                data pipelines
              </span>
              .
            </p>
          </motion.div>

          {/* Compact Focus Chips */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className='flex flex-wrap gap-2 mb-8'
          >
            {focusAreas.map((area) => (
              <div
                key={area.code}
                className='inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#111113] border border-zinc-800/80 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] font-mono text-[11px] text-zinc-300'
              >
                <span
                  className='w-1.5 h-1.5 rounded-full flex-shrink-0'
                  style={{
                    backgroundColor: area.dot,
                    boxShadow: `0 0 8px ${area.dot}`,
                  }}
                />
                <span className='text-zinc-600'>{area.code}</span>
                <span>{area.label}</span>
              </div>
            ))}
          </motion.div>

          {/* Copy Email + Download CV + Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className='flex flex-wrap items-center gap-3'
          >
            <button
              type='button'
              onClick={handleCopyEmail}
              className={`group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                copied
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                  : 'bg-zinc-100 text-zinc-900 hover:bg-white hover:shadow-lg hover:shadow-white/10'
              }`}
            >
              {copied ? (
                <>
                  <Check className='h-4 w-4' />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className='h-3.5 w-3.5 text-zinc-600 group-hover:text-zinc-900 transition-colors' />
                  Copy my email
                </>
              )}
            </button>

            <a
              href='/assets/cv/Untara%20Eka%20Saputra%20Resume.pdf'
              download='Untara-Eka-Saputra-Resume.pdf'
              className='group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-white/[0.06] hover:bg-white/[0.11] text-zinc-200 hover:text-white border border-white/12 hover:border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-300'
            >
              <Download className='h-3.5 w-3.5 text-zinc-400 group-hover:text-white group-hover:translate-y-0.5 transition-all duration-200' />
              Download CV
            </a>

            <div className='flex items-center gap-2 sm:ml-1'>
              {socialLinks.map((link) => (
                <SocialIcon key={link.platform} link={link} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
