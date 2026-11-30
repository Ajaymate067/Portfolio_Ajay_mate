import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import { achievementsData } from '@/data/portfolio';
import { Award, Calendar, ArrowUpRight, CheckCircle2, GitPullRequest } from 'lucide-react';

export default function Achievements() {
  return (
    <section id="achievements" className="section-wrapper-editorial bg-[#080808] border-b border-[#292629]">
      <div className="mx-auto max-w-[1280px]">
        {/* Section Heading */}
        <SectionHeading
          idPrefix="06"
          label="EXPERIENCE &amp; ACHIEVEMENTS"
          title="PRACTICAL EXPERIENCES"
          subtitle="Documented milestones in open-source development, collaborative hackathons, and college engineering activities. Stated honestly without invented prizes or rankings."
        />

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {achievementsData.map((item, idx) => (
            <div
              key={item.id}
              className="editorial-panel p-6 sm:p-7 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 hover:border-[#FF453A]/60"
            >
              <div className="corner-bracket corner-bracket-tl" />
              <div className="corner-bracket corner-bracket-tr" />
              <div className="corner-bracket corner-bracket-bl" />
              <div className="corner-bracket corner-bracket-br" />

              <div>
                {/* Header: Date and Index */}
                <div className="flex items-center justify-between gap-2 mb-3 pb-3 border-b border-[#292629]">
                  <span className="font-mono text-xs font-bold text-[#FF453A]">
                    EXP. 0{idx + 1}
                  </span>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#AAA6A3] bg-[#080808] px-2 py-0.5 border border-[#292629]">
                    <Calendar className="w-3 h-3 text-[#FF453A]" />
                    <span>{item.date}</span>
                  </div>
                </div>

                {/* Title */}
                <h3
                  className="font-display font-bold text-xl sm:text-2xl text-[#F2F0EB] group-hover:text-[#FF453A] transition-colors mb-1 uppercase tracking-tight"
                  style={{ fontFamily: "'Barlow Condensed', 'Anton', sans-serif" }}
                >
                  {item.title}
                </h3>

                {/* Role Pill */}
                <div className="font-mono text-xs text-[#00F0FF] mb-4 uppercase tracking-wider font-medium">
                  {item.role}
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-[#AAA6A3] leading-relaxed mb-5">
                  {item.summary}
                </p>

                {/* Key Details List */}
                <div className="space-y-2 bg-[#080808] p-4 border border-[#292629] mb-5">
                  <span className="font-mono text-[10px] text-[#FF453A] uppercase tracking-wider font-semibold block mb-2">
                    // Key Details &amp; Activities
                  </span>
                  <ul className="space-y-1.5 text-xs text-[#F2F0EB]">
                    {item.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2">
                        <span className="text-[#FF453A] font-bold">›</span>
                        <span className="leading-relaxed">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Link if provided */}
              <div className="pt-3 border-t border-[#292629]">
                {item.link ? (
                  <a
                    href={item.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#FF453A] hover:underline uppercase tracking-wider"
                  >
                    <span>{item.link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-[#666362] uppercase tracking-wider">
                    Verified Participation
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
