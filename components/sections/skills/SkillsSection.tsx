'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';

type CategoryId = 'all' | 'frontend' | 'backend' | 'database' | 'tools';

type Skill = {
  name: string;
  icon: string;
  category: Exclude<CategoryId, 'all'>;
  tag: string;
  role: string;
  glow: string;
  invert?: boolean;
};

const skills: Skill[] = [
  // Frontend
  {
    name: 'React',
    icon: '/assets/icon/react.png',
    category: 'frontend',
    tag: 'FE',
    role: 'UI Library',
    glow: '#38bdf8',
  },
  {
    name: 'Next.js',
    icon: '/assets/icon/next-js.svg',
    category: 'frontend',
    tag: 'FE',
    role: 'Full-stack React',
    glow: '#e4e4e7',
    invert: true,
  },
  {
    name: 'JavaScript',
    icon: '/assets/icon/javascript-js.svg',
    category: 'frontend',
    tag: 'FE',
    role: 'Web Logic',
    glow: '#facc15',
  },
  {
    name: 'Tailwind CSS',
    icon: '/assets/icon/tailwind-css.svg',
    category: 'frontend',
    tag: 'FE',
    role: 'Utility Styling',
    glow: '#22d3ee',
  },
  {
    name: 'HTML5',
    icon: '/assets/icon/html.png',
    category: 'frontend',
    tag: 'FE',
    role: 'Markup',
    glow: '#f97316',
  },
  {
    name: 'CSS3',
    icon: '/assets/icon/css.svg',
    category: 'frontend',
    tag: 'FE',
    role: 'Layouts',
    glow: '#3b82f6',
  },
  // Backend
  {
    name: 'Laravel',
    icon: '/assets/icon/laravel.svg',
    category: 'backend',
    tag: 'BE',
    role: 'REST API & MVC',
    glow: '#ef4444',
  },
  {
    name: 'PHP',
    icon: '/assets/icon/php.png',
    category: 'backend',
    tag: 'BE',
    role: 'Server-side',
    glow: '#818cf8',
  },
  {
    name: 'Python',
    icon: '/assets/icon/python.svg',
    category: 'backend',
    tag: 'BE',
    role: 'Scripting & Data',
    glow: '#60a5fa',
  },
  // Database
  {
    name: 'MySQL',
    icon: '/assets/icon/mysql.svg',
    category: 'database',
    tag: 'DB',
    role: 'Relational SQL',
    glow: '#38bdf8',
  },
  {
    name: 'Firebase',
    icon: '/assets/icon/file-type-firebase.svg',
    category: 'database',
    tag: 'DB',
    role: 'Cloud & Realtime',
    glow: '#fbbf24',
  },
  // Tools
  {
    name: 'Git',
    icon: '/assets/icon/git.svg',
    category: 'tools',
    tag: 'TOOL',
    role: 'Version Control',
    glow: '#f97316',
  },
  {
    name: 'GitHub',
    icon: '/assets/icon/github.svg',
    category: 'tools',
    tag: 'TOOL',
    role: 'Collab & CI',
    glow: '#e4e4e7',
    invert: true,
  },
  {
    name: 'VS Code',
    icon: '/assets/icon/vscode.svg',
    category: 'tools',
    tag: 'TOOL',
    role: 'Code Editor',
    glow: '#3b82f6',
  },
  {
    name: 'Docker',
    icon: '/assets/icon/docker.svg',
    category: 'tools',
    tag: 'TOOL',
    role: 'Containers',
    glow: '#0ea5e9',
  },
  {
    name: 'Postman',
    icon: '/assets/icon/postman.svg',
    category: 'tools',
    tag: 'TOOL',
    role: 'API Testing',
    glow: '#fb923c',
  },
];

const filterTabs: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'Tools' },
];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const filteredSkills =
    activeCategory === 'all'
      ? skills
      : skills.filter((s) => s.category === activeCategory);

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
    setHoveredSkill(null);
  };

  return (
    <section id='skills' className='scroll-mt-20'>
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
            <h2 className='font-semibold tracking-tight text-[30px] text-zinc-100 mb-3'>
              tech stack
            </h2>
            <p className='text-sm text-zinc-500'>
              Technologies and tools I use to bring ideas to life.
            </p>

            {/* Filter Tabs */}
            <div className='flex items-center gap-1.5 flex-wrap mt-6'>
              {filterTabs.map((tab) => {
                const isActive = activeCategory === tab.id;
                const count =
                  tab.id === 'all'
                    ? skills.length
                    : skills.filter((s) => s.category === tab.id).length;

                return (
                  <button
                    key={tab.id}
                    type='button'
                    onClick={() => setActiveCategory(tab.id)}
                    className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-zinc-100'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId='skills-filter-pill'
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                        className='absolute inset-0 rounded-full bg-zinc-800/80 border border-zinc-700/60'
                      />
                    )}
                    <span className='relative z-10'>{tab.label}</span>
                    <span
                      className={`relative z-10 font-mono text-[10px] ${
                        isActive ? 'text-zinc-400' : 'text-zinc-600'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Linear-style Synced Border Spotlight Grid */}
          <motion.div
            layout
            onMouseMove={handleGridMouseMove}
            onMouseLeave={handleGridMouseLeave}
            className='grid grid-cols-2 sm:grid-cols-4 gap-2.5'
          >
            <AnimatePresence mode='popLayout'>
              {filteredSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.22, delay: index * 0.02 }}
                  ref={(el) => {
                    if (el) {
                      cardRefs.current.set(skill.name, el);
                    } else {
                      cardRefs.current.delete(skill.name);
                    }
                  }}
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() =>
                    setHoveredSkill((prev) =>
                      prev?.name === skill.name ? null : prev
                    )
                  }
                  className='group relative rounded-xl p-px bg-zinc-800/60 overflow-hidden cursor-default'
                  style={{
                    backgroundImage:
                      'radial-gradient(220px circle at var(--x, -999px) var(--y, -999px), rgba(244, 244, 245, 0.42), rgba(39, 39, 42, 0.6) 65%)',
                  }}
                >
                  {/* Inner Card Surface */}
                  <div className='relative h-full rounded-[11px] bg-gradient-to-b from-[#131316] to-[#0c0c0e] p-3.5 flex flex-col justify-between gap-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] overflow-hidden'>
                    {/* Synced surface spotlight */}
                    <div
                      aria-hidden='true'
                      className='pointer-events-none absolute inset-0'
                      style={{
                        background:
                          'radial-gradient(200px circle at var(--x, -999px) var(--y, -999px), rgba(255, 255, 255, 0.045), transparent 70%)',
                      }}
                    />

                    {/* Brand-color ambient glow on hover */}
                    <div
                      aria-hidden='true'
                      className='pointer-events-none absolute -top-6 -left-6 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-25 transition-opacity duration-300'
                      style={{ backgroundColor: skill.glow }}
                    />

                    {/* Top Row: Icon Tile + Category Tag */}
                    <div className='relative z-10 flex items-start justify-between'>
                      <div className='w-9 h-9 rounded-lg bg-zinc-900/90 border border-zinc-800/90 group-hover:border-zinc-700/80 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] flex items-center justify-center transition-colors duration-200'>
                        <Image
                          src={skill.icon}
                          alt={`${skill.name} icon`}
                          width={20}
                          height={20}
                          unoptimized
                          className={`object-contain grayscale-[30%] opacity-85 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 ${
                            skill.invert ? 'invert' : ''
                          }`}
                        />
                      </div>

                      <span className='font-mono text-[9px] tracking-widest text-zinc-600 group-hover:text-zinc-400 transition-colors'>
                        {skill.tag}
                      </span>
                    </div>

                    {/* Bottom Row: Name + Role */}
                    <div className='relative z-10'>
                      <div className='text-[13.5px] font-medium text-zinc-200 group-hover:text-white transition-colors leading-tight'>
                        {skill.name}
                      </div>
                      <div className='text-[11px] font-mono text-zinc-500 group-hover:text-zinc-400 transition-colors mt-0.5 truncate'>
                        {skill.role}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Interactive Status Footer */}
          <div className='mt-3 px-3.5 py-2 rounded-lg bg-[#111113] border border-zinc-800/70 flex items-center justify-between gap-3 font-mono text-[11px]'>
            <div className='flex items-center gap-2.5 min-w-0'>
              <span
                className='w-2 h-2 rounded-full flex-shrink-0 transition-colors duration-300'
                style={{
                  backgroundColor: hoveredSkill ? hoveredSkill.glow : '#52525b',
                  boxShadow: hoveredSkill
                    ? `0 0 10px ${hoveredSkill.glow}`
                    : 'none',
                }}
              />
              <AnimatePresence mode='wait'>
                {hoveredSkill ? (
                  <motion.span
                    key={hoveredSkill.name}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.12 }}
                    className='truncate text-zinc-300'
                  >
                    {hoveredSkill.name}
                    <span className='text-zinc-600 mx-1.5'>·</span>
                    <span className='text-zinc-500'>{hoveredSkill.role}</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key='idle'
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.12 }}
                    className='truncate text-zinc-500'
                  >
                    Hover any card to inspect stack
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <span className='text-zinc-600 flex-shrink-0'>
              {filteredSkills.length}/{skills.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
