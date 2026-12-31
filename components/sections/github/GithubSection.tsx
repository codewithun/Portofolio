'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tooltip as ReactTooltip } from 'react-tooltip';
import { ArrowUpRight, Flame, GitCommitHorizontal, Github, Sparkles } from 'lucide-react';
import 'react-tooltip/dist/react-tooltip.css';

type YearOption = 'last' | 2026 | 2025 | 2024;

type Activity = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

const yearOptions: { id: YearOption; label: string }[] = [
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

const GLASS_TILE_CLASSES: Record<number, string> = {
  0: 'bg-gradient-to-br from-white/[0.07] to-white/[0.015] border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-1px_0_rgba(0,0,0,0.45)]',
  1: 'bg-gradient-to-br from-emerald-400/30 to-emerald-900/45 border-emerald-300/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),inset_0_-1px_1px_rgba(0,0,0,0.35),0_0_8px_rgba(16,185,129,0.2)]',
  2: 'bg-gradient-to-br from-emerald-400/55 to-emerald-700/60 border-emerald-200/45 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(0,0,0,0.35),0_0_10px_rgba(16,185,129,0.3)]',
  3: 'bg-gradient-to-br from-emerald-300/75 to-emerald-500/75 border-emerald-100/60 shadow-[inset_0_1px_1px_rgba(255,255,255,0.58),inset_0_-1px_1px_rgba(0,0,0,0.28),0_0_12px_rgba(52,211,153,0.42)]',
  4: 'bg-gradient-to-br from-emerald-100/95 to-emerald-400/90 border-white/80 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.85),inset_0_-1px_1px_rgba(0,0,0,0.22),0_0_14px_rgba(110,231,183,0.55)]',
};

function parseUtcDate(dateStr: string) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return {
    year: y,
    monthIndex: m - 1,
    day: d,
    weekday: new Date(Date.UTC(y, m - 1, d)).getUTCDay(),
  };
}

function formatActivityDate(dateStr: string) {
  const { year, monthIndex, day } = parseUtcDate(dateStr);
  return `${day} ${MONTHS[monthIndex]} ${year}`;
}

function buildWeeks(activities: Activity[]) {
  if (activities.length === 0) return [];
  const firstWeekday = parseUtcDate(activities[0].date).weekday;
  const padded: (Activity | null)[] = [
    ...Array<null>(firstWeekday).fill(null),
    ...activities,
  ];
  const weeks: (Activity | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    const slice = padded.slice(i, i + 7);
    while (slice.length < 7) slice.push(null);
    weeks.push(slice);
  }
  return weeks;
}

export default function GithubSection() {
  const [selectedYear, setSelectedYear] = useState<YearOption>('last');
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [hoveredActivity, setHoveredActivity] = useState<{
    date: string;
    count: number;
  } | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);

    fetch(
      `https://github-contributions-api.jogruber.de/v4/codewithun?y=${String(selectedYear)}`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch GitHub contributions');
        return res.json();
      })
      .then((json: { contributions?: Activity[] }) => {
        setActivities(Array.isArray(json.contributions) ? json.contributions : []);
        setLoading(false);
      })
      .catch((err) => {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(true);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [selectedYear]);

  const weeks = useMemo(() => buildWeeks(activities), [activities]);

  const monthLabels = useMemo(() => {
    const labels: { weekIndex: number; label: string }[] = [];
    weeks.forEach((week, weekIndex) => {
      const firstDay = week.find((d): d is Activity => d !== null);
      if (!firstDay) return;
      const monthName = MONTHS[parseUtcDate(firstDay.date).monthIndex];
      const prev = labels[labels.length - 1];
      if (!prev || prev.label !== monthName) {
        labels.push({ weekIndex, label: monthName });
      }
    });
    return labels.filter((item, idx, arr) => {
      if (idx === 0 && arr[1] && arr[1].weekIndex - item.weekIndex < 3) {
        return false;
      }
      if (idx === arr.length - 1 && weeks.length - item.weekIndex < 3) {
        return false;
      }
      return true;
    });
  }, [weeks]);

  const stats = useMemo(() => {
    let total = 0;
    let activeDays = 0;
    let currentStreak = 0;
    let bestStreak = 0;
    let peakCount = 0;

    for (const day of activities) {
      total += day.count;
      if (day.count > 0) {
        activeDays += 1;
        currentStreak += 1;
        if (currentStreak > bestStreak) bestStreak = currentStreak;
        if (day.count > peakCount) peakCount = day.count;
      } else {
        currentStreak = 0;
      }
    }

    return { total, activeDays, bestStreak, peakCount };
  }, [activities]);

  const handleGridMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!gridRef.current) return;
    const rect = gridRef.current.getBoundingClientRect();
    gridRef.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    gridRef.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleGridMouseLeave = () => {
    if (gridRef.current) {
      gridRef.current.style.setProperty('--mx', '-999px');
      gridRef.current.style.setProperty('--my', '-999px');
    }
    setHoveredActivity(null);
  };

  return (
    <section id='github' className='scroll-mt-20'>
      <div className='relative w-full max-w-3xl mx-auto'>
        {/* Corner Accents for the Section */}
        <div className='absolute top-0 left-0 w-2 h-2 border-t-[1.5px] border-l-[1.5px] border-zinc-500 z-20 pointer-events-none' />
        <div className='absolute top-0 right-0 w-2 h-2 border-t-[1.5px] border-r-[1.5px] border-zinc-500 z-20 pointer-events-none' />
        <div className='absolute bottom-0 left-0 w-2 h-2 border-b-[1.5px] border-l-[1.5px] border-zinc-500 z-20 pointer-events-none' />
        <div className='absolute bottom-0 right-0 w-2 h-2 border-b-[1.5px] border-r-[1.5px] border-zinc-500 z-20 pointer-events-none' />

        <div className='p-4'>
          {/* Header & Segmented Liquid Glass Year Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4'
          >
            <div className='flex items-center gap-3'>
              <div className='w-8 h-8 rounded-xl bg-white/[0.06] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] flex items-center justify-center text-zinc-100'>
                <Github className='h-4 w-4' />
              </div>
              <div>
                <span className='block text-sm font-medium text-zinc-100 tracking-tight'>
                  GitHub Contributions
                </span>
                <p className='text-[11px] font-mono text-zinc-500'>
                  @codewithun
                </p>
              </div>
            </div>

            {/* Segmented Liquid Glass Year Pill */}
            <div className='inline-flex items-center gap-0.5 p-1 rounded-full bg-[#111113] border border-white/10 shadow-[inset_0_1px_2px_rgba(0,0,0,0.45)] self-start sm:self-auto'>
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
          </motion.div>

          {/* Compact Liquid Glass Stats Pills */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className='grid grid-cols-3 gap-2 mb-4'
          >
            <div className='rounded-xl bg-white/[0.03] border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] px-3 py-2 flex items-center justify-between'>
              <span className='inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-400'>
                <GitCommitHorizontal className='h-3.5 w-3.5 text-emerald-400' />
                <span className='hidden sm:inline'>Total</span>
              </span>
              <span className='text-xs sm:text-sm font-mono font-semibold text-zinc-100'>
                {loading ? '—' : stats.total}
              </span>
            </div>

            <div className='rounded-xl bg-white/[0.03] border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] px-3 py-2 flex items-center justify-between'>
              <span className='inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-400'>
                <Flame className='h-3.5 w-3.5 text-emerald-400' />
                <span className='hidden sm:inline'>Streak</span>
              </span>
              <span className='text-xs sm:text-sm font-mono font-semibold text-zinc-100'>
                {loading ? '—' : `${stats.bestStreak}d`}
              </span>
            </div>

            <div className='rounded-xl bg-white/[0.03] border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] px-3 py-2 flex items-center justify-between'>
              <span className='inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-400'>
                <Sparkles className='h-3.5 w-3.5 text-emerald-400' />
                <span className='hidden sm:inline'>Peak</span>
              </span>
              <span className='text-xs sm:text-sm font-mono font-semibold text-zinc-100'>
                {loading ? '—' : `${stats.peakCount}/d`}
              </span>
            </div>
          </motion.div>

          {/* Liquid Glass Squircle Contribution Tiles directly on #0a0a0b */}
          <div
            ref={gridRef}
            onMouseMove={handleGridMouseMove}
            onMouseLeave={handleGridMouseLeave}
            className='relative overflow-x-auto pb-1'
          >
            {/* Subtle cursor light reflection across tiles (no outer box) */}
            <div
              aria-hidden='true'
              className='pointer-events-none absolute inset-0 z-10'
              style={{
                background:
                  'radial-gradient(150px circle at var(--mx, -999px) var(--my, -999px), rgba(255, 255, 255, 0.06), transparent 70%)',
              }}
            />

            {error ? (
              <div className='py-8 text-center text-xs font-mono text-zinc-500'>
                Unable to load GitHub contributions right now.
              </div>
            ) : loading ? (
              <div className='min-w-[620px]'>
                <div className='h-4 mb-1.5' />
                <div
                  className='grid gap-[3px]'
                  style={{ gridTemplateColumns: 'repeat(53, minmax(0, 1fr))' }}
                >
                  {Array.from({ length: 53 }).map((_, wIdx) => (
                    <div key={wIdx} className='flex flex-col gap-[3px]'>
                      {Array.from({ length: 7 }).map((__, dIdx) => (
                        <div
                          key={dIdx}
                          className='aspect-square w-full rounded-[3.5px] bg-white/[0.04] border border-white/[0.06] animate-pulse'
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className='min-w-[620px] pt-1 px-1 pb-1'>
                {/* Month Labels */}
                <div
                  className='relative h-4 mb-1.5 text-[10px] font-mono text-zinc-500 select-none grid'
                  style={{
                    gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                  }}
                >
                  {monthLabels.map((m) => (
                    <span
                      key={`${m.label}-${m.weekIndex}`}
                      style={{ gridColumnStart: m.weekIndex + 1 }}
                      className='whitespace-nowrap'
                    >
                      {m.label}
                    </span>
                  ))}
                </div>

                {/* 53x7 Liquid Glass Tiles */}
                <div
                  className='grid gap-[3px]'
                  style={{
                    gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                  }}
                >
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className='flex flex-col gap-[3px]'>
                      {week.map((day, dIdx) => {
                        if (!day) {
                          return (
                            <div
                              key={`empty-${wIdx}-${dIdx}`}
                              className='aspect-square w-full'
                            />
                          );
                        }

                        const formattedDate = formatActivityDate(day.date);
                        const tooltipText =
                          day.count === 0
                            ? `No contributions on ${formattedDate}`
                            : `${day.count} contributions on ${formattedDate}`;

                        return (
                          <div
                            key={day.date}
                            data-tooltip-id='github-tooltip'
                            data-tooltip-content={tooltipText}
                            onMouseEnter={() =>
                              setHoveredActivity({
                                date: formattedDate,
                                count: day.count,
                              })
                            }
                            className={`relative aspect-square w-full rounded-[3.5px] border backdrop-blur-sm transition-transform duration-150 ease-out hover:scale-[1.4] hover:z-30 cursor-pointer overflow-hidden ${
                              GLASS_TILE_CLASSES[day.level] ??
                              GLASS_TILE_CLASSES[0]
                            }`}
                          >
                            {/* Upper Liquid Glass Specular Glaze */}
                            <span
                              aria-hidden='true'
                              className='pointer-events-none absolute inset-x-[1px] top-[1px] h-[42%] rounded-t-[2.5px] bg-gradient-to-b from-white/35 to-transparent'
                            />
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <ReactTooltip
              id='github-tooltip'
              className='!backdrop-blur-xl !bg-zinc-900/80 !border !border-white/15 !text-zinc-100 !text-xs !rounded-xl !shadow-2xl'
              style={{ padding: '6px 12px', zIndex: 50, opacity: 1 }}
            />
          </div>

          {/* Bottom Telemetry + Liquid Glass Legend */}
          <div className='mt-3.5 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono'>
            <div className='text-zinc-500 min-h-[18px] flex items-center'>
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
                    className='text-zinc-500'
                  >
                    {loading
                      ? 'Loading contributions...'
                      : `${stats.activeDays} active days`}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <div className='flex items-center gap-3'>
              {/* Liquid Glass Legend */}
              <div className='flex items-center gap-1.5 text-zinc-500'>
                <span>Less</span>
                <div className='flex items-center gap-[3px]'>
                  {[0, 1, 2, 3, 4].map((level) => (
                    <span
                      key={level}
                      className={`relative w-2.5 h-2.5 rounded-[3px] border overflow-hidden ${GLASS_TILE_CLASSES[level]}`}
                    >
                      <span
                        aria-hidden='true'
                        className='pointer-events-none absolute inset-x-[0.5px] top-[0.5px] h-[42%] rounded-t-[2px] bg-gradient-to-b from-white/35 to-transparent'
                      />
                    </span>
                  ))}
                </div>
                <span>More</span>
              </div>

              <a
                href='https://github.com/codewithun'
                target='_blank'
                rel='noreferrer'
                className='inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-all duration-200'
              >
                <span>github.com/codewithun</span>
                <ArrowUpRight className='h-3 w-3' />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
