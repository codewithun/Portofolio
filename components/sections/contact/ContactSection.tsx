'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Cherry_Bomb_One } from 'next/font/google';

const cherryBomb = Cherry_Bomb_One({
  weight: '400',
  subsets: ['latin'],
});

const japaneseChars = ['ウ', 'ン', 'タ', 'ラ'];
const GRID_SPACING = 36;

export default function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: -1e3, y: -1e3 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: -1e3, y: -1e3 });
    setHoveredIndex(null);
  };

  const isCursorActive = mousePos.x > -500 && mousePos.y > -500;

  return (
    <section id='contact' className='scroll-mt-20'>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className='relative w-full max-w-3xl mx-auto border border-zinc-800/40 overflow-hidden'
      >
        {/* Corner Accents for the Section */}
        <div className='absolute -top-px -left-px w-2 h-2 border-t-[1.5px] border-l-[1.5px] border-zinc-500 z-20 pointer-events-none' />
        <div className='absolute -top-px -right-px w-2 h-2 border-t-[1.5px] border-r-[1.5px] border-zinc-500 z-20 pointer-events-none' />
        <div className='absolute -bottom-px -left-px w-2 h-2 border-b-[1.5px] border-l-[1.5px] border-zinc-500 z-20 pointer-events-none' />
        <div className='absolute -bottom-px -right-px w-2 h-2 border-b-[1.5px] border-r-[1.5px] border-zinc-500 z-20 pointer-events-none' />

        {/* Cursor-reactive background spotlight & grid (mirrors background Dots effect) */}
        {isCursorActive && (
          <>
            <div
              aria-hidden='true'
              className='absolute inset-0 pointer-events-none z-0'
              style={{
                background: `radial-gradient(200px circle at ${mousePos.x}px ${mousePos.y}px, rgba(228, 228, 231, 0.06), transparent 70%)`,
              }}
            />
            <svg
              aria-hidden='true'
              className='absolute inset-0 w-full h-full pointer-events-none z-0'
              style={{
                WebkitMaskImage: `radial-gradient(180px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)`,
                maskImage: `radial-gradient(180px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)`,
              }}
            >
              <defs>
                <pattern
                  id='contact-cursor-grid'
                  x={0}
                  y={0}
                  width={GRID_SPACING}
                  height={GRID_SPACING}
                  patternUnits='userSpaceOnUse'
                >
                  <line
                    x1={GRID_SPACING / 2}
                    y1={0}
                    x2={GRID_SPACING / 2}
                    y2={GRID_SPACING}
                    stroke='#a1a1aa'
                    strokeWidth={1}
                    strokeDasharray='4 8'
                    opacity={0.35}
                  />
                  <line
                    x1={0}
                    y1={GRID_SPACING / 2}
                    x2={GRID_SPACING}
                    y2={GRID_SPACING / 2}
                    stroke='#a1a1aa'
                    strokeWidth={1}
                    strokeDasharray='4 8'
                    opacity={0.35}
                  />
                  <circle
                    cx={GRID_SPACING / 2}
                    cy={GRID_SPACING / 2}
                    r={1.4}
                    fill='#e4e4e7'
                    opacity={0.75}
                  />
                </pattern>
              </defs>
              <rect width='100%' height='100%' fill='url(#contact-cursor-grid)' />
            </svg>
          </>
        )}

        <div className='relative z-10 p-4 py-10'>
          <div className='w-full text-center'>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className='flex justify-center'
            >
              <h2
                aria-label='ウンタラ'
                className={`${cherryBomb.className} inline-flex items-center justify-center gap-1.5 sm:gap-2.5 select-none`}
              >
                {japaneseChars.map((char, index) => {
                  const isActive = hoveredIndex === index;

                  return (
                    <span
                      key={index}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() =>
                        setHoveredIndex((prev) => (prev === index ? null : prev))
                      }
                      className='relative inline-flex items-center justify-center px-2.5 py-2 sm:px-3.5 sm:py-2.5 cursor-default'
                    >
                      {/* Per-character cell highlight + radial glow */}
                      <span
                        aria-hidden='true'
                        className='absolute inset-0 rounded-sm pointer-events-none transition-all ease-out'
                        style={{
                          transitionDuration: isActive ? '120ms' : '450ms',
                          opacity: isActive ? 1 : 0,
                          transform: isActive ? 'scale(1)' : 'scale(0.92)',
                          background:
                            'radial-gradient(circle at center, rgba(228, 228, 231, 0.12) 0%, rgba(161, 161, 170, 0.06) 70%, transparent 100%)',
                          boxShadow: 'inset 0 0 0 1px rgba(161, 161, 170, 0.28)',
                        }}
                      >
                        <span className='absolute -top-px -left-px w-1.5 h-1.5 border-t border-l border-zinc-300/80' />
                        <span className='absolute -top-px -right-px w-1.5 h-1.5 border-t border-r border-zinc-300/80' />
                        <span className='absolute -bottom-px -left-px w-1.5 h-1.5 border-b border-l border-zinc-300/80' />
                        <span className='absolute -bottom-px -right-px w-1.5 h-1.5 border-b border-r border-zinc-300/80' />
                      </span>

                      {/* Character glyph */}
                      <span
                        className='relative z-10 text-[60px] md:text-[80px] leading-none transition-all ease-out'
                        style={{
                          transitionDuration: isActive ? '120ms' : '450ms',
                          color: isActive ? '#f4f4f5' : 'transparent',
                          WebkitTextStroke: isActive
                            ? '2px #e4e4e7'
                            : '2px #71717a',
                          transform: isActive
                            ? 'translateY(-4px) scale(1.06)'
                            : 'translateY(0) scale(1)',
                          filter: isActive
                            ? 'drop-shadow(0 0 18px rgba(228, 228, 231, 0.32))'
                            : 'none',
                        }}
                      >
                        {char}
                      </span>
                    </span>
                  );
                })}
              </h2>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
