import React from 'react';
import { personalInfo } from '@/data/portfolio';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { Mail, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#292629] bg-[#080808] py-10 px-5 sm:px-8 relative z-10">
      <div className="mx-auto max-w-[1280px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        
        {/* Left: Name & Short Professional Description */}
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span
              className="font-bold text-xl text-[#F2F0EB] tracking-wider"
              style={{ fontFamily: "'Anton', 'Barlow Condensed', sans-serif" }}
            >
              {personalInfo.name.toUpperCase()}
              <span className="text-[#FF453A]">.</span>
            </span>
            <span className="text-[#666362]">/</span>
            <span className="font-mono text-xs text-[#AAA6A3]">© {currentYear}</span>
          </div>
          <p className="font-mono text-xs text-[#AAA6A3] max-w-lg leading-relaxed">
            First-Year B.Tech CSE (AI &amp; ML) Student at Newton School of Technology, Pune · Aspiring Software Engineer.
          </p>
        </div>

        {/* Right: Direct Profile Links */}
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[#AAA6A3] hover:text-[#FF453A] transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>

          <span className="text-[#292629]">|</span>

          <a
            href={personalInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[#AAA6A3] hover:text-[#FF453A] transition-colors"
          >
            <LinkedinIcon className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>

          <span className="text-[#292629]">|</span>

          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-1.5 text-[#AAA6A3] hover:text-[#FF453A] transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email</span>
          </a>
        </div>
      </div>

      {/* Bottom Sub-credit */}
      <div className="mx-auto max-w-[1280px] mt-6 pt-4 border-t border-[#18181b] flex items-center justify-between text-[10px] font-mono text-[#666362]">
        <span>S&amp;AI ASSESSMENT PORTFOLIO · NEWTON SCHOOL OF TECHNOLOGY</span>
        <span>REACT 19 + TYPESCRIPT + TAILWIND V4</span>
      </div>
    </footer>
  );
}
