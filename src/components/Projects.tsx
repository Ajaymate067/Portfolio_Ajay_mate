import React, { useState } from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import { projects, Project } from '@/data/portfolio';
import { ArrowUpRight, ExternalLink, X, Info } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-wrapper-editorial bg-[#080808] border-b border-[#292629]">
      <div className="mx-auto max-w-[1280px]">
        {/* Section Heading */}
        <SectionHeading
          idPrefix="04"
          label="PROJECTS"
          title="ENGINEERING PROJECTS"
          subtitle="Real projects developed through personal initiatives and collaborative hackathons. Each entry highlights purpose, technical architecture, and individual contributions."
        />

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className="editorial-panel flex flex-col justify-between p-6 sm:p-7 relative group transition-all duration-300 hover:-translate-y-1 hover:border-[#FF453A]/60 hover:shadow-[0_8px_28px_rgba(255,69,58,0.14)]"
            >
              {/* Corner Brackets */}
              <div className="corner-bracket corner-bracket-tl" />
              <div className="corner-bracket corner-bracket-tr" />
              <div className="corner-bracket corner-bracket-bl" />
              <div className="corner-bracket corner-bracket-br" />

              <div>
                {/* Top Row: Index and Category */}
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[#292629]">
                  <span className="font-mono text-xs font-bold text-[#FF453A]">
                    PROJ. 0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#AAA6A3] bg-[#080808] px-2 py-0.5 border border-[#292629]">
                    {project.category}
                  </span>
                </div>

                {/* Project Title */}
                <h3
                  className="font-display font-bold text-xl sm:text-2xl text-[#F2F0EB] group-hover:text-[#FF453A] transition-colors mb-2 leading-snug tracking-tight uppercase"
                  style={{ fontFamily: "'Barlow Condensed', 'Anton', sans-serif" }}
                >
                  {project.title}
                </h3>

                {/* Tagline / Description */}
                <p className="text-xs sm:text-sm text-[#AAA6A3] leading-relaxed mb-4">
                  {project.tagline}
                </p>

                {/* Purpose / Problem */}
                <div className="mb-4">
                  <span className="font-mono text-[10px] text-[#FF453A] block mb-1 uppercase tracking-wider font-semibold">
                    // Purpose &amp; Problem
                  </span>
                  <p className="text-xs text-[#AAA6A3] leading-relaxed line-clamp-3">
                    {project.purpose}
                  </p>
                </div>

                {/* My Role Box */}
                <div className="mb-5 p-3.5 bg-[#080808] border border-[#292629]">
                  <span className="font-mono text-[10px] text-[#00F0FF] block mb-1 uppercase tracking-wider font-semibold">
                    // My Actual Role
                  </span>
                  <p className="text-xs text-[#F2F0EB] leading-relaxed line-clamp-3">
                    {project.myRole}
                  </p>
                </div>

                {/* Team Note if applicable */}
                {project.teamNote && (
                  <div className="mb-4 p-2.5 bg-[#18181b] border-l-2 border-[#FF453A] text-[11px] text-[#AAA6A3] flex items-start gap-2">
                    <Info className="w-3.5 h-3.5 text-[#FF453A] flex-shrink-0 mt-0.5" />
                    <span>{project.teamNote}</span>
                  </div>
                )}
              </div>

              {/* Bottom: Tech Stack & Actions */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-5 pt-3 border-t border-[#292629]">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-2 py-0.5 bg-[#18181b] text-[#AAA6A3] border border-[#292629]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="font-mono text-[10px] px-2 py-0.5 bg-[#080808] text-[#FF453A] border border-[#292629]">
                      +{project.techStack.length - 5} more
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#292629]">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="font-mono text-xs text-[#FF453A] hover:underline flex items-center gap-1 font-semibold tracking-wider uppercase group/btn focus-visible:ring-1 focus-visible:ring-[#FF453A] rounded px-1"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#AAA6A3] hover:text-[#FF453A] transition-colors p-1.5 flex items-center gap-1 font-mono text-[11px]"
                        title="Live Demo"
                        aria-label={`${project.title} Live Demo`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Demo</span>
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#AAA6A3] hover:text-[#FF453A] transition-colors p-1.5 flex items-center gap-1 font-mono text-[11px]"
                        title="Source Code"
                        aria-label={`${project.title} GitHub Repository`}
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="editorial-panel max-w-2xl w-full p-6 sm:p-8 bg-[#111113] border border-[#FF453A]/60 max-h-[85vh] overflow-y-auto shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="corner-bracket corner-bracket-tl" />
            <div className="corner-bracket corner-bracket-tr" />
            <div className="corner-bracket corner-bracket-bl" />
            <div className="corner-bracket corner-bracket-br" />

            {/* Modal Header */}
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#292629]">
              <div className="font-mono text-xs text-[#FF453A] uppercase tracking-wider flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#FF453A]" />
                <span>PROJECT_SPEC: {selectedProject.id}</span>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="font-mono text-xs text-[#AAA6A3] hover:text-[#FF453A] flex items-center gap-1 uppercase"
                aria-label="Close Project Details"
              >
                <span>CLOSE</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3
              id="case-study-title"
              className="font-display font-bold text-2xl sm:text-3xl text-[#F2F0EB] mb-2 uppercase"
              style={{ fontFamily: "'Barlow Condensed', 'Anton', sans-serif" }}
            >
              {selectedProject.title}
            </h3>

            <div className="font-mono text-xs text-[#AAA6A3] mb-5">
              Category: {selectedProject.category}
              {selectedProject.event && ` · Event: ${selectedProject.event}`}
            </div>

            {/* Modal Content Sections */}
            <div className="space-y-5 text-sm">
              <div>
                <h4 className="font-mono text-xs text-[#FF453A] uppercase tracking-wider mb-1.5 font-semibold">
                  01. Project Purpose &amp; Problem Addressed
                </h4>
                <p className="text-[#F2F0EB] leading-relaxed bg-[#080808] p-4 border border-[#292629]">
                  {selectedProject.purpose}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs text-[#00F0FF] uppercase tracking-wider mb-1.5 font-semibold">
                  02. My Specific Role &amp; Contribution
                </h4>
                <p className="text-[#F2F0EB] leading-relaxed bg-[#080808] p-4 border border-[#292629]">
                  {selectedProject.myRole}
                </p>
              </div>

              {selectedProject.features && selectedProject.features.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs text-[#FF453A] uppercase tracking-wider mb-1.5 font-semibold">
                    03. Key Features
                  </h4>
                  <ul className="space-y-1.5 bg-[#080808] p-4 border border-[#292629]">
                    {selectedProject.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#F2F0EB]">
                        <span className="text-[#FF453A] font-bold">›</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.teamNote && (
                <div>
                  <h4 className="font-mono text-xs text-[#AAA6A3] uppercase tracking-wider mb-1.5 font-semibold">
                    Team &amp; Transparency Notice
                  </h4>
                  <p className="text-xs text-[#AAA6A3] leading-relaxed bg-[#18181b] p-3 border-l-2 border-[#FF453A]">
                    {selectedProject.teamNote}
                  </p>
                </div>
              )}

              <div>
                <h4 className="font-mono text-xs text-[#FF453A] uppercase tracking-wider mb-1.5 font-semibold">
                  04. Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-3 py-1 bg-[#080808] border border-[#292629] text-[#F2F0EB]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="pt-4 border-t border-[#292629] flex flex-wrap items-center gap-3">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial-primary text-xs py-2 px-4"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial-secondary text-xs py-2 px-4"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
