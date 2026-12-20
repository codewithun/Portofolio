'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { useState } from 'react';

type CategoryId = 'frontend' | 'backend' | 'database' | 'tools';

type Skill = {
  name: string;
  icon: string;
  category: CategoryId;
  role: string;
  invert?: boolean;
};

const skills: Skill[] = [
  // Frontend
  {
    name: 'React',
    icon: '/assets/icon/react.png',
    category: 'frontend',
    role: 'Component UI Library',
  },
  {
    name: 'Next.js',
    icon: '/assets/icon/next-js.svg',
    category: 'frontend',
    role: 'Full-stack React Framework',
    invert: true,
  },
  {
    name: 'JavaScript',
    icon: '/assets/icon/javascript-js.svg',
    category: 'frontend',
    role: 'Interactive Web Logic',
  },
  {
    name: 'Tailwind CSS',
    icon: '/assets/icon/tailwind-css.svg',
    category: 'frontend',
    role: 'Utility-first Styling',
  },
  {
    name: 'HTML5',
    icon: '/assets/icon/html.png',
    category: 'frontend',
    role: 'Semantic Markup',
  },
  {
    name: 'CSS3',
    icon: '/assets/icon/css.svg',
    category: 'frontend',
    role: 'Responsive Layouts',
  },
  // Backend
  {
    name: 'Laravel',
    icon: '/assets/icon/laravel.svg',
    category: 'backend',
    role: 'REST API & MVC',
  },
  {
    name: 'PHP',
    icon: '/assets/icon/php.png',
    category: 'backend',
    role: 'Server-side Web',
  },
  {
    name: 'Python',
    icon: '/assets/icon/python.svg',
    category: 'backend',
    role: 'Scripting & Data',
  },
  // Database
  {
    name: 'MySQL',
    icon: '/assets/icon/mysql.svg',
    category: 'database',
    role: 'Relational SQL',
  },
  {
    name: 'Firebase',
    icon: '/assets/icon/file-type-firebase.svg',
    category: 'database',
    role: 'Cloud & Realtime',
  },
  // Tools
  {
    name: 'Git',
    icon: '/assets/icon/git.svg',
    category: 'tools',
    role: 'Version Control',
  },
  {
    name: 'GitHub',
    icon: '/assets/icon/github.svg',
    category: 'tools',
    role: 'Collaboration & CI',
    invert: true,
  },
  {
    name: 'VS Code',
    icon: '/assets/icon/vscode.svg',
    category: 'tools',
    role: 'Code Editor',
  },
  {
    name: 'Docker',
    icon: '/assets/icon/docker.svg',
    category: 'tools',
    role: 'Containerization',
  },
  {
    name: 'Postman',
    icon: '/assets/icon/postman.svg',
    category: 'tools',
    role: 'API Testing',
  },
];

function SpotlightBentoCard({
  indexLabel,
  title,
  count,
  className = '',
  delay = 0,
  children,
}: {
  indexLabel: string;
  title: string;
  count: number;
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  const [pointer, setPointer] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer((p) => ({ ...p, active: false }))}
      className={`relative rounded-xl bg-[#111113] border border-zinc-800/80 hover:border-zinc-700/80 p-4 overflow-hidden transition-colors duration-300 ${className}`}
    >
      {/* Cursor Spotlight */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 transition-opacity duration-300'
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${pointer.x}px ${pointer.y}px, rgba(228, 228, 231, 0.075), transparent 70%)`,
        }}
      />

      {/* Card Header */}
      <div className='relative z-10 flex items-center justify-between mb-3.5'>
        <div className='flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500'>
          <span className='text-zinc-600'>{indexLabel}</span>
          <span className='text-zinc-700'>//</span>
          <span className='text-zinc-400 font-medium'>{title}</span>
        </div>
        <span className='px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800/80 font-mono text-[10px] text-zinc-500'>
          {count}
        </span>
      </div>

      <div className='relative z-10'>{children}</div>
    </motion.div>
  );
}

function SkillRow({
  skill,
  onHover,
}: {
  skill: Skill;
  onHover: (skill: Skill | null) => void;
}) {
  return (
    <div
      onMouseEnter={() => onHover(skill)}
      onMouseLeave={() => onHover(null)}
      className='group/row flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800/70 hover:border-zinc-600/80 hover:bg-zinc-800/60 transition-all duration-200 cursor-default'
    >
      <div className='flex items-center gap-3 min-w-0'>
        <div className='w-7 h-7 rounded-md bg-zinc-800/70 border border-zinc-700/40 flex items-center justify-center flex-shrink-0'>
          <Image
            src={skill.icon}
            alt={`${skill.name} icon`}
            width={18}
            height={18}
            unoptimized
            className={`object-contain grayscale-[35%] opacity-85 group-hover/row:grayscale-0 group-hover/row:opacity-100 group-hover/row:scale-110 transition-all duration-200 ${
              skill.invert ? 'invert' : ''
            }`}
          />
        </div>
        <span className='text-[13px] font-medium text-zinc-300 group-hover/row:text-white transition-colors truncate'>
          {skill.name}
        </span>
      </div>
      <span className='text-[10.5px] font-mono text-zinc-500 group-hover/row:text-zinc-400 transition-colors flex-shrink-0'>
        {skill.role}
      </span>
    </div>
  );
}

export default function SkillsSection() {
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);

  const frontendSkills = skills.filter((s) => s.category === 'frontend');
  const backendSkills = skills.filter((s) => s.category === 'backend');
  const databaseSkills = skills.filter((s) => s.category === 'database');
  const toolSkills = skills.filter((s) => s.category === 'tools');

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
            <div className='flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4'>
              <div>
                <h2 className='font-semibold tracking-tight text-[30px] text-zinc-100 mb-3'>
                  tech stack
                </h2>
                <p className='text-sm text-zinc-500'>
                  Technologies and tools I use to bring ideas to life.
                </p>
              </div>

              {/* Live Inspector Pill */}
              <div className='inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#111113] border border-zinc-800/80 font-mono text-[11px] text-zinc-400 min-w-[230px] h-8 overflow-hidden'>
                <Terminal className='h-3 w-3 text-zinc-500 flex-shrink-0' />
                <AnimatePresence mode='wait'>
                  {hoveredSkill ? (
                    <motion.span
                      key={hoveredSkill.name}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
                      className='truncate'
                    >
                      <span className='text-zinc-200'>{hoveredSkill.name}</span>
                      <span className='text-zinc-600 mx-1.5'>·</span>
                      <span className='text-zinc-500'>{hoveredSkill.role}</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key='default'
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
                      className='text-zinc-500 truncate'
                    >
                      {skills.length} technologies · 4 domains
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Bento Grid */}
          <div className='grid grid-cols-1 md:grid-cols-12 gap-3'>
            {/* 01 Frontend */}
            <SpotlightBentoCard
              indexLabel='01'
              title='Frontend'
              count={frontendSkills.length}
              className='md:col-span-7'
              delay={0.05}
            >
              <div className='grid grid-cols-3 gap-2.5'>
                {frontendSkills.map((skill) => (
                  <div
                    key={skill.name}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className='group/tile flex flex-col items-center justify-center gap-2 py-3 px-2 rounded-lg bg-zinc-900/60 border border-zinc-800/70 hover:border-zinc-600/80 hover:bg-zinc-800/60 transition-all duration-200 cursor-default'
                  >
                    <div className='relative w-7 h-7 flex items-center justify-center'>
                      <Image
                        src={skill.icon}
                        alt={`${skill.name} icon`}
                        width={26}
                        height={26}
                        unoptimized
                        className={`object-contain grayscale-[35%] opacity-80 group-hover/tile:grayscale-0 group-hover/tile:opacity-100 group-hover/tile:scale-110 transition-all duration-200 ${
                          skill.invert ? 'invert' : ''
                        }`}
                      />
                    </div>
                    <span className='text-[11px] font-medium text-zinc-400 group-hover/tile:text-zinc-100 transition-colors text-center leading-tight'>
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </SpotlightBentoCard>

            {/* 02 Backend */}
            <SpotlightBentoCard
              indexLabel='02'
              title='Backend'
              count={backendSkills.length}
              className='md:col-span-5'
              delay={0.1}
            >
              <div className='flex flex-col gap-2'>
                {backendSkills.map((skill) => (
                  <SkillRow key={skill.name} skill={skill} onHover={setHoveredSkill} />
                ))}
              </div>
            </SpotlightBentoCard>

            {/* 03 Database */}
            <SpotlightBentoCard
              indexLabel='03'
              title='Database'
              count={databaseSkills.length}
              className='md:col-span-5'
              delay={0.15}
            >
              <div className='flex flex-col gap-2'>
                {databaseSkills.map((skill) => (
                  <SkillRow key={skill.name} skill={skill} onHover={setHoveredSkill} />
                ))}
              </div>
            </SpotlightBentoCard>

            {/* 04 Tools & Workflow */}
            <SpotlightBentoCard
              indexLabel='04'
              title='Tools & Workflow'
              count={toolSkills.length}
              className='md:col-span-7'
              delay={0.2}
            >
              <div className='flex flex-wrap gap-2'>
                {toolSkills.map((skill) => (
                  <div
                    key={skill.name}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className='group/pill inline-flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800/70 hover:border-zinc-600/80 hover:bg-zinc-800/60 transition-all duration-200 cursor-default'
                  >
                    <Image
                      src={skill.icon}
                      alt={`${skill.name} icon`}
                      width={18}
                      height={18}
                      unoptimized
                      className={`object-contain grayscale-[35%] opacity-80 group-hover/pill:grayscale-0 group-hover/pill:opacity-100 group-hover/pill:scale-110 transition-all duration-200 ${
                        skill.invert ? 'invert' : ''
                      }`}
                    />
                    <span className='text-xs font-medium text-zinc-300 group-hover/pill:text-white transition-colors'>
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </SpotlightBentoCard>
          </div>
        </div>
      </div>
    </section>
  );
}
