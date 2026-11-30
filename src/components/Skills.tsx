import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import { skillCategories, SkillLevel } from '@/data/portfolio';

const levelBadgeStyles: Record<SkillLevel, string> = {
  Fundamentals: 'bg-[#00F0FF]/10 text-[#00F0FF] border-[#00F0FF]/30',
  'Project Experience': 'bg-[#FF453A]/10 text-[#FF453A] border-[#FF453A]/30',
  Learning: 'bg-[#18181b] text-[#AAA6A3] border-[#292629]',
};

export default function Skills() {
  return (
    <section id="skills" className="section-wrapper-editorial bg-[#080808] border-b border-[#292629]">
      <div className="mx-auto max-w-[1280px]">
        {/* Section Heading */}
        <SectionHeading
          idPrefix="03"
          label="SKILLS & TOOLKIT"
          title="TECHNICAL COMPETENCIES"
          subtitle="Honest assessment of programming languages, web engineering, AI concepts, and developer tools actively used in academic coursework and projects. Grounded in actual experience without arbitrary percentage meters."
        />

        {/* Legend / Key */}
        <div className="flex flex-wrap items-center gap-4 mb-8 p-3.5 bg-[#111113] border border-[#292629] text-xs font-mono">
          <span className="text-[#666362] uppercase tracking-wider">// Proficiency Key:</span>
          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 border text-[10px] ${levelBadgeStyles['Fundamentals']}`}>
              Fundamentals
            </span>
            <span className="text-[#AAA6A3] text-[11px]">Core grounding</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 border text-[10px] ${levelBadgeStyles['Project Experience']}`}>
              Project Experience
            </span>
            <span className="text-[#AAA6A3] text-[11px]">Applied in live code</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 border text-[10px] ${levelBadgeStyles['Learning']}`}>
              Learning
            </span>
            <span className="text-[#AAA6A3] text-[11px]">Active coursework &amp; study</span>
          </div>
        </div>

        {/* Skills Grid: 4 Domains */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <div
                key={category.id}
                className="editorial-panel p-6 sm:p-7 flex flex-col justify-between"
              >
                <div className="corner-bracket corner-bracket-tl" />
                <div className="corner-bracket corner-bracket-tr" />
                <div className="corner-bracket corner-bracket-bl" />
                <div className="corner-bracket corner-bracket-br" />

                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between gap-3 mb-3 pb-3 border-b border-[#292629]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded bg-[#18181b] border border-[#292629] flex items-center justify-center text-[#FF453A]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3
                        className="font-display font-bold text-xl text-[#F2F0EB] tracking-tight uppercase"
                        style={{ fontFamily: "'Barlow Condensed', 'Anton', sans-serif" }}
                      >
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] text-[#666362]">DOMAIN 0{idx + 1}</span>
                  </div>

                  <p className="text-xs text-[#AAA6A3] mb-5 leading-relaxed">
                    {category.subtitle}
                  </p>

                  {/* Skills List */}
                  <div className="space-y-2">
                    {category.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="px-3.5 py-2.5 bg-[#080808] border border-[#292629] flex items-center justify-between hover:border-[#FF453A]/50 transition-colors"
                      >
                        <span className="text-xs sm:text-sm font-medium text-[#F2F0EB]">
                          {skill.name}
                        </span>
                        <span
                          className={`font-mono text-[10px] px-2 py-0.5 border tracking-wider ${levelBadgeStyles[skill.level]}`}
                        >
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-[#292629] flex items-center justify-between text-[10px] font-mono text-[#666362]">
                  <span>CATEGORY: {category.id.toUpperCase()}</span>
                  <span className="text-[#FF453A]">VERIFIED // COURSEWORK &amp; CODE</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
