'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitHubCalendar, type Year } from 'react-github-calendar';
import { Tooltip as ReactTooltip } from 'react-tooltip';
import { ArrowUpRight, Github } from 'lucide-react';
import 'react-tooltip/dist/react-tooltip.css';

const yearOptions: { id: Year; label: string }[] = [
  { id: 'last', label: 'Last' },
  { id: 2026, label: '2026' },
  { id: 2025, label: '2025' },
  { id: 2024, label: '2024' },
];

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function formatActivityDate(dateStr: string) {
  const [year, month, day] = dateStr.split('-');
  return `${parseInt(day, 10)} ${MONTHS[parseInt(month, 10) - 1]} ${year}`;
}

export default function GithubSection() {
  const [mounted, setMounted] = useState(false);
  const [selectedYear, setSelectedYear] = useState<Year>('last');
  const [hoveredActivity, setHoveredActivity] = useState<{
    date: string;
    count: number;
  } | null>(null);
  const glassRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const explicitTheme = {
    light: [
      'rgba(255, 255, 255, 0.06)',
      '#065f46',
      '#059669',
      '#10b981',
      '#34d399',
    ],
    dark: [
      'rgba(255, 255, 255, 0.06)',
      '#065f46',
      '#059669',
      '#10b981',
      '#34d399',
    ],
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!glassRef.current) return;
    const rect = glassRef.current.getBoundingClientRect();
    glassRef.current.style.setProperty('--gx', `${e.clientX - rect.left}px`);
    glassRef.current.style.setProperty('--gy', `${e.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    if (!glassRef.current) return;
    glassRef.current.style.setProperty('--gx', '-999px');
    glassRef.current.style.setProperty('--gy', '-999px');
    setHoveredActivity(null);
  };

  if (!mounted) {
    return (
      <section id='github' className='scroll-mt-20'>
        <div className='relative w-full max-w-3xl mx-auto'>
          <div className='p-4'>
            <div className='w-full min-h-[220px] rounded-2xl bg-[#0c0c0e]/80 border border-white/10 backdrop-blur-xl' />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id='github' className='scroll-mt-20'>
      <div className='relative w-full max-w-3xl mx-auto'>
        {/* Corner Accents for the Section */}
        <div className='absolute top-0 left-0 w-2 h-2 border-t-[1.5px] border-l-[1.5px] border-zinc-500 z-20 pointer-events-none' />
        <div className='absolute top-0 right-0 w-2 h-2 border-t-[1.5px] border-r-[1.5px] border-zinc-500 z-20 pointer-events-none' />
        <div className='absolute bottom-0 left-0 w-2 h-2 border-b-[1.5px] border-l-[1.5px] border-zinc-500 z-20 pointer-events-none' />
        <div className='absolute bottom-0 right-0 w-2 h-2 border-b-[1.5px] border-r-[1.5px] border-zinc-500 z-20 pointer-events-none' />

        <div className='p-4'>
          {/* Apple Liquid Glass Card Shell */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            ref={glassRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className='relative rounded-2xl p-px overflow-hidden shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)]'
            style={{
              backgroundImage:
                'radial-gradient(300px circle at var(--gx, -999px) var(--gy, -999px), rgba(255, 255, 255, 0.42), rgba(255, 255, 255, 0.12) 45%, rgba(255, 255, 255, 0.05) 100%)',
            }}
          >
            {/* Inner Dark Liquid Glass Surface (blends cleanly with #0a0a0b) */}
            <div className='relative rounded-[15px] bg-[#0c0c0e]/85 backdrop-blur-xl p-4 sm:p-5 overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-1px_0_rgba(255,255,255,0.03)]'>
              {/* Subtle Specular Glass Rim Sheen */}
              <div
                aria-hidden='true'
                className='pointer-events-none absolute inset-0'
                style={{
                  background:
                    'linear-gradient(125deg, rgba(255, 255, 255, 0.05) 0%, transparent 38%)',
                }}
              />

              {/* Cursor Specular Glint */}
              <div
                aria-hidden='true'
                className='pointer-events-none absolute inset-0'
                style={{
                  background:
                    'radial-gradient(260px circle at var(--gx, -999px) var(--gy, -999px), rgba(255, 255, 255, 0.07), transparent 65%)',
                }}
              />

              {/* Top Glass Control Header */}
              <div className='relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4'>
                <div className='flex items-center gap-3'>
                  <div className='w-8 h-8 rounded-xl bg-white/[0.08] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] flex items-center justify-center text-zinc-100'>
                    <Github className='h-4 w-4' />
                  </div>
                  <div>
                    <div className='flex items-center gap-2'>
                      <span className='text-sm font-medium text-zinc-100 tracking-tight'>
                        GitHub Contributions
                      </span>
                      <span className='inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-400/10 border border-emerald-400/25 text-[9.5px] font-mono text-emerald-300'>
                        <span className='w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse' />
                        Active
                      </span>
                    </div>
                    <p className='text-[11px] font-mono text-zinc-400/80'>
                      @codewithun · activity matrix
                    </p>
                  </div>
                </div>

                {/* Segmented Liquid Glass Year Pill */}
                <div className='inline-flex items-center gap-0.5 p-1 rounded-full bg-black/30 border border-white/10 shadow-[inset_0_1px_2px_rgba(0,0,0,0.4)] self-start sm:self-auto'>
                  {yearOptions.map((opt) => {
                    const isActive = selectedYear === opt.id;
                    return (
                      <button
                        key={String(opt.id)}
                        type='button'
                        onClick={() => setSelectedYear(opt.id)}
                        className={`relative px-2.5 py-1 rounded-full text-[11px] font-mono transition-colors duration-200 cursor-pointer ${
                          isActive
                            ? 'text-white'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId='github-glass-year'
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 32,
                            }}
                            className='absolute inset-0 rounded-full bg-white/[0.14] border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]'
                          />
                        )}
                        <span className='relative z-10'>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Inner Container for Calendar */}
              <div className='relative z-10 rounded-xl bg-[#09090b]/80 border border-white/[0.06] p-3 sm:p-4'>
                <div className='w-full [&_svg]:w-full [&_svg]:h-auto [&_svg]:max-w-full [&_article]:w-full [&_.react-activity-calendar__footer]:mt-3 [&_.react-activity-calendar__footer]:text-[11px] [&_.react-activity-calendar__footer]:text-zinc-400 [&_.react-activity-calendar__footer]:font-mono relative'>
                  <GitHubCalendar
                    username='codewithun'
                    year={selectedYear}
                    theme={explicitTheme}
                    colorScheme='dark'
                    blockSize={13}
                    blockMargin={2.5}
                    blockRadius={3}
                    fontSize={11}
                    showTotalCount={true}
                    renderBlock={(block, activity) => {
                      const formattedDate = formatActivityDate(activity.date);
                      const tooltipText =
                        activity.count === 0
                          ? `No contributions on ${formattedDate}`
                          : `${activity.count} contributions on ${formattedDate}`;

                      return React.cloneElement(block, {
                        'data-tooltip-id': 'github-tooltip',
                        'data-tooltip-content': tooltipText,
                        onMouseEnter: () =>
                          setHoveredActivity({
                            date: formattedDate,
                            count: activity.count,
                          }),
                      });
                    }}
                  />
                  <ReactTooltip
                    id='github-tooltip'
                    className='!backdrop-blur-xl !bg-zinc-900/80 !border !border-white/15 !text-zinc-100 !text-xs !rounded-xl !shadow-2xl'
                    style={{ padding: '6px 12px', zIndex: 50, opacity: 1 }}
                  />
                </div>
              </div>

              {/* Bottom Glass Telemetry Bar */}
              <div className='relative z-10 mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono'>
                <div className='text-zinc-400 min-h-[18px] flex items-center'>
                  <AnimatePresence mode='wait'>
                    {hoveredActivity ? (
                      <motion.span
                        key={hoveredActivity.date}
                        initial={{ opacity: 0, y: 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -2 }}
                        transition={{ duration: 0.12 }}
                        className='text-zinc-200'
                      >
                        <span className='text-emerald-300 font-medium'>
                          {hoveredActivity.count}
                        </span>{' '}
                        {hoveredActivity.count === 1
                          ? 'contribution'
                          : 'contributions'}{' '}
                        on {hoveredActivity.date}
                      </motion.span>
                    ) : (
                      <motion.span
                        key='default'
                        initial={{ opacity: 0, y: 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -2 }}
                        transition={{ duration: 0.12 }}
                        className='text-zinc-400/90'
                      >
                        Fig. 2 · Contributions from GitHub
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                <a
                  href='https://github.com/codewithun'
                  target='_blank'
                  rel='noreferrer'
                  className='inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-200'
                >
                  <span>github.com/codewithun</span>
                  <ArrowUpRight className='h-3 w-3' />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
