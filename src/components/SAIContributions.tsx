import React, { useState } from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import { saiContributionsData, SaiContribution } from '@/data/portfolio';
import { GitPullRequest, GitFork, ArrowUpRight, Check, ExternalLink, Filter } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';

export default function SAIContributions() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Dynamic Programming',
    'Graph Algorithms',
    'Array Invariants',
    'Sliding Window',
    'Recursion & Memoization',
    'Language Fundamentals',
    'Operating Systems & Scheduling',
  ];

  const filteredPrs =
    selectedCategory === 'All'
      ? saiContributionsData.prs
      : saiContributionsData.prs.filter((pr) => pr.category === selectedCategory);

  return (
    <section
      id="sai-contributions"
      className="section-wrapper-editorial bg-[#080808] border-b border-[#292629] relative"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Section Heading */}
        <SectionHeading
          idPrefix="05"
          label="S&AI ASSESSMENT"
          title={saiContributionsData.title.toUpperCase()}
          subtitle={saiContributionsData.subtitle}
        />

        {/* ============================================================
            PROMINENT REPOSITORY & ASSESSMENT BANNER
            ============================================================ */}
        <div className="editorial-panel p-6 sm:p-8 mb-10 border border-[#FF453A]/40 bg-gradient-to-br from-[#111113] via-[#111113] to-[#181113] relative">
          <div className="corner-bracket corner-bracket-tl !border-[#FF453A]" />
          <div className="corner-bracket corner-bracket-tr !border-[#FF453A]" />
          <div className="corner-bracket corner-bracket-bl !border-[#FF453A]" />
          <div className="corner-bracket corner-bracket-br !border-[#FF453A]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left: Summary and Context */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-2.5 py-0.5 bg-[#FF453A] text-white text-[11px] font-mono font-bold uppercase tracking-wider">
                  CORE ASSESSMENT SECTION
                </span>
                <span className="font-mono text-xs text-[#AAA6A3] tracking-wider">
                  10 PULL REQUESTS SUBMITTED
                </span>
              </div>

              <h3
                className="font-display font-bold text-2xl sm:text-3xl text-[#F2F0EB] mb-3 uppercase tracking-tight"
                style={{ fontFamily: "'Barlow Condensed', 'Anton', sans-serif" }}
              >
                OPEN-SOURCE ALGORITHM DOCUMENTATION &amp; RIGOR
              </h3>

              <p className="text-sm sm:text-base text-[#AAA6A3] leading-relaxed">
                {saiContributionsData.summary}
              </p>
            </div>

            {/* Right: Quick Repo & Fork Links */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <a
                href={saiContributionsData.originalRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 bg-[#080808] border border-[#292629] hover:border-[#FF453A] transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <GithubIcon className="w-4 h-4 text-[#FF453A]" />
                  <div>
                    <span className="text-[10px] font-mono text-[#666362] uppercase block">
                      UPSTREAM REPOSITORY
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#F2F0EB] group-hover:text-[#FF453A] transition-colors">
                      S-AI-Projects/algo
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#AAA6A3] group-hover:text-[#FF453A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={saiContributionsData.forkRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 bg-[#080808] border border-[#292629] hover:border-[#FF453A] transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <GitFork className="w-4 h-4 text-[#00F0FF]" />
                  <div>
                    <span className="text-[10px] font-mono text-[#666362] uppercase block">
                      MY WORKING FORK
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#F2F0EB] group-hover:text-[#00F0FF] transition-colors">
                      Ajaymate067/algo
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#AAA6A3] group-hover:text-[#00F0FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* ============================================================
            CATEGORY FILTER BUTTONS
            ============================================================ */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 font-mono text-xs scrollbar-none">
          <span className="flex items-center gap-1.5 text-[#666362] uppercase mr-2 flex-shrink-0">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter:</span>
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 whitespace-nowrap transition-all border ${
                selectedCategory === cat
                  ? 'bg-[#FF453A] border-[#FF453A] text-white font-semibold'
                  : 'bg-[#111113] border-[#292629] text-[#AAA6A3] hover:text-[#F2F0EB] hover:border-[#FF453A]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ============================================================
            ALL 10 CONTRIBUTIONS CARDS GRID
            ============================================================ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPrs.map((pr) => (
            <div
              key={pr.id}
              className="editorial-panel p-6 sm:p-7 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 hover:border-[#FF453A]/60 hover:shadow-[0_8px_24px_rgba(255,69,58,0.12)]"
            >
              <div className="corner-bracket corner-bracket-tl" />
              <div className="corner-bracket corner-bracket-tr" />
              <div className="corner-bracket corner-bracket-bl" />
              <div className="corner-bracket corner-bracket-br" />

              <div>
                {/* Header: Task ID, PR #, and Category */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-[#292629]">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-[#FF453A]/15 text-[#FF453A] border border-[#FF453A]/40 font-mono text-xs font-bold tracking-wider">
                      {pr.taskId}
                    </span>
                    <span className="font-mono text-xs text-[#AAA6A3]">
                      PR #{pr.prNumber}
                    </span>
                  </div>

                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#AAA6A3] bg-[#080808] px-2 py-0.5 border border-[#292629]">
                    {pr.category}
                  </span>
                </div>

                {/* Contribution Title */}
                <h4
                  className="font-display font-bold text-xl sm:text-2xl text-[#F2F0EB] group-hover:text-[#FF453A] transition-colors mb-3 tracking-tight leading-snug"
                  style={{ fontFamily: "'Barlow Condensed', 'Anton', sans-serif" }}
                >
                  {pr.title}
                </h4>

                {/* Concrete Contribution Bullets */}
                <div className="mb-5 bg-[#080808] p-4 border border-[#292629]">
                  <span className="text-[10px] font-mono text-[#FF453A] uppercase tracking-wider font-semibold block mb-2">
                    // Contribution Breakdown
                  </span>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#F2F0EB]">
                    {pr.contributionPoints.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <span className="text-[#FF453A] font-bold">›</span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer: Honest Status and Direct Link */}
              <div className="pt-3 border-t border-[#292629] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-mono text-xs text-[#AAA6A3]">
                  <span className="w-2 h-2 rounded-full bg-[#00F0FF]" />
                  <span>Status: Submitted</span>
                </div>

                <a
                  href={pr.prUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#FF453A] hover:underline uppercase tracking-wider"
                  aria-label={`View Pull Request ${pr.prNumber} on GitHub`}
                >
                  <GitPullRequest className="w-3.5 h-3.5" />
                  <span>View PR #{pr.prNumber} on GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout Note */}
        <div className="mt-8 p-4 bg-[#111113] border border-[#292629] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-[#AAA6A3]">
          <div>
            <span className="text-[#F2F0EB] font-semibold">Repository: </span>
            <a
              href="https://github.com/S-AI-Projects/algo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF453A] hover:underline"
            >
              github.com/S-AI-Projects/algo
            </a>
          </div>
          <div className="text-[11px] text-[#666362]">
            Note: All 10 PRs submitted from working fork Ajaymate067/algo. Links lead directly to official GitHub PR records.
          </div>
        </div>
      </div>
    </section>
  );
}
