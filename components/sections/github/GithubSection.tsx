'use client';

import React, { useEffect, useState } from 'react';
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

type GlassTileStyle = {
  fill: string;
  stroke: string;
  sheen: string;
  rim: string;
  glow?: string;
};

const GLASS_LEVELS: Record<number, GlassTileStyle> = {
  0: {
    fill: 'rgba(255, 255, 255, 0.045)',
    stroke: 'rgba(255, 255, 255, 0.14)',
    sheen: 'rgba(255, 255, 255, 0.08)',
    rim: 'rgba(255, 255, 255, 0.24)',
  },
  1: {
    fill: 'rgba(16, 185, 129, 0.22)',
    stroke: 'rgba(110, 231, 183, 0.32)',
    sheen: 'rgba(255, 255, 255, 0.18)',
    rim: 'rgba(209, 250, 229, 0.42)',
    glow: 'drop-shadow(0 0 3px rgba(16, 185, 129, 0.25))',
  },
  2: {
    fill: 'rgba(16, 185, 129, 0.42)',
    stroke: 'rgba(110, 231, 183, 0.48)',
    sheen: 'rgba(255, 255, 255, 0.24)',
    rim: 'rgba(236, 253, 245, 0.55)',
    glow: 'drop-shadow(0 0 4px rgba(16, 185, 129, 0.35))',
  },
  3: {
    fill: 'rgba(52, 211, 153, 0.65)',
    stroke: 'rgba(167, 243, 208, 0.65)',
    sheen: 'rgba(255, 255, 255, 0.28)',
    rim: 'rgba(255, 255, 255, 0.68)',
    glow: 'drop-shadow(0 0 5px rgba(52, 211, 153, 0.45))',
  },
  4: {
    fill: 'rgba(110, 231, 183, 0.88)',
    stroke: 'rgba(236, 253, 245, 0.82)',
    sheen: 'rgba(255, 255, 255, 0.36)',
    rim: 'rgba(255, 255, 255, 0.85)',
    glow: 'drop-shadow(0 0 6px rgba(110, 231, 183, 0.55))',
  },
};

function formatActivityDate(dateStr: string) {
  const [year, month, day] = dateStr.split('-');
  return `${parseInt(day, 10)} ${MONTHS[parseInt(month, 10) - 1]} ${year}`;
}

function GlassSquareLayers({
  x,
  y,
  width,
  height,
  rx,
  level,
  baseStyle,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  rx: number;
  level: number;
  baseStyle?: React.CSSProperties;
}) {
  const palette = GLASS_LEVELS[level] ?? GLASS_LEVELS[0];
  const inset = 0.4;
  const innerW = Math.max(4, width - inset * 2);
  const innerH = Math.max(4, height - inset * 2);
  const sheenH = Math.max(2, innerH * 0.36);

  return (
    <>
      {/* Translucent glass tile body */}
      <rect
        x={x + inset}
        y={y + inset}
        width={innerW}
        height={innerH}
        rx={rx}
        ry={rx}
        fill={palette.fill}
        stroke={palette.stroke}
        strokeWidth={0.75}
        style={{
          ...baseStyle,
          stroke: palette.stroke,
          filter: palette.glow,
        }}
      />

      {/* Upper liquid specular sheen */}
      <rect
        x={x + inset + 1}
        y={y + inset + 0.7}
        width={Math.max(2, innerW - 2)}
        height={sheenH}
        rx={Math.max(1, rx - 1)}
        ry={Math.max(1, rx - 1)}
        fill={palette.sheen}
        pointerEvents='none'
      />

      {/* Top rim light highlight */}
      <line
        x1={x + 2.6}
        y1={y + inset + 0.4}
        x2={x + width - 2.6}
        y2={y + inset + 0.4}
        stroke={palette.rim}
        strokeWidth={0.65}
        strokeLinecap='round'
        pointerEvents='none'
      />

      {/* Bottom depth edge */}
      <line
        x1={x + 2.6}
        y1={y + height - inset - 0.3}
        x2={x + width - 2.6}
        y2={y + height - inset - 0.3}
        stroke='rgba(0, 0, 0, 0.35)'
        strokeWidth={0.55}
        strokeLinecap='round'
        pointerEvents='none'
      />
    </>
  );
}

export default function GithubSection() {
  const [mounted, setMounted] = useState(false);
  const [selectedYear, setSelectedYear] = useState<Year>('last');
  const [hoveredActivity, setHoveredActivity] = useState<{
    date: string;
    count: number;
  } | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const explicitTheme = {
    light: [
      'rgba(255, 255, 255, 0.05)',
      '#065f46',
      '#059669',
      '#10b981',
      '#34d399',
    ],
    dark: [
      'rgba(255, 255, 255, 0.05)',
      '#065f46',
      '#059669',
      '#10b981',
      '#34d399',
    ],
  };

  if (!mounted) {
    return (
      <section id='github' className='scroll-mt-20'>
        <div className='relative w-full max-w-3xl mx-auto'>
          <div className='p-4'>
            <div className='w-full min-h-[180px]' />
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
          {/* Header & Segmented Year Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4'
          >
            <div className='flex items-center gap-3'>
              <div className='w-8 h-8 rounded-xl bg-white/[0.06] border border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] flex items-center justify-center text-zinc-100'>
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

          {/* Liquid Glass Contribution Squares directly on #0a0a0b */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.05 }}
            onMouseLeave={() => setHoveredActivity(null)}
            className='w-full [&_svg]:w-full [&_svg]:h-auto [&_svg]:max-w-full [&_article]:w-full [&_.react-activity-calendar__footer]:mt-3 [&_.react-activity-calendar__footer]:text-[11px] [&_.react-activity-calendar__footer]:text-zinc-400 [&_.react-activity-calendar__footer]:font-mono relative'
          >
            <GitHubCalendar
              username='codewithun'
              year={selectedYear}
              theme={explicitTheme}
              colorScheme='dark'
              blockSize={13}
              blockMargin={2.5}
              blockRadius={3.5}
              fontSize={11}
              showTotalCount={true}
              renderBlock={(block, activity) => {
                const formattedDate = formatActivityDate(activity.date);
                const tooltipText =
                  activity.count === 0
                    ? `No contributions on ${formattedDate}`
                    : `${activity.count} contributions on ${formattedDate}`;

                const x = Number(block.props.x ?? 0);
                const y = Number(block.props.y ?? 0);
                const width = Number(block.props.width ?? 13);
                const height = Number(block.props.height ?? 13);
                const rx = Number(block.props.rx ?? 3.5);

                return (
                  <g
                    key={activity.date}
                    data-tooltip-id='github-tooltip'
                    data-tooltip-content={tooltipText}
                    onMouseEnter={() =>
                      setHoveredActivity({
                        date: formattedDate,
                        count: activity.count,
                      })
                    }
                    className='cursor-pointer transition-all duration-150 hover:brightness-125'
                  >
                    <GlassSquareLayers
                      x={x}
                      y={y}
                      width={width}
                      height={height}
                      rx={rx}
                      level={activity.level}
                      baseStyle={block.props.style}
                    />
                  </g>
                );
              }}
              renderColorLegend={(legendSvg, level) => {
                const width = Number(legendSvg.props.width ?? 13);
                const height = Number(legendSvg.props.height ?? 13);

                return React.cloneElement(
                  legendSvg as React.ReactElement<React.SVGProps<SVGSVGElement>>,
                  {},
                  <GlassSquareLayers
                    x={0}
                    y={0}
                    width={width}
                    height={height}
                    rx={3.5}
                    level={level}
                  />
                );
              }}
            />
            <ReactTooltip
              id='github-tooltip'
              className='!backdrop-blur-xl !bg-zinc-900/80 !border !border-white/15 !text-zinc-100 !text-xs !rounded-xl !shadow-2xl'
              style={{ padding: '6px 12px', zIndex: 50, opacity: 1 }}
            />
          </motion.div>

          {/* Bottom Telemetry Bar */}
          <div className='mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono'>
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
                    Fig. 2 · Contributions from GitHub
                  </motion.span>
                )}
              </AnimatePresence>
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
    </section>
  );
}
