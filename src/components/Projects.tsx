import React, { useState } from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import { projects, type Project } from '@/data/portfolio';
import { ArrowUpRight, Globe2, X } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-wrapper-editorial bg-transparent border-b border-[#292629]">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          idPrefix="02"
          label="SELECTED WORK"
          title="HACKATHONS & PROJECTS"
          subtitle="A couple of projects built through college events and team collaboration. Open the live demos to explore."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="editorial-panel group relative flex flex-col p-5 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF453A]/60 hover:shadow-[0_8px_28px_rgba(255,69,58,0.14)]"
            >
              <div className="corner-bracket corner-bracket-tl" />
              <div className="corner-bracket corner-bracket-tr" />
              <div className="corner-bracket corner-bracket-bl" />
              <div className="corner-bracket corner-bracket-br" />

              {project.previewImage && (
                <div className="project-preview-scan mb-5">
                  <img src={project.previewImage} alt={`${project.title} website preview`} loading="lazy" />
                </div>
              )}

              <div className="flex items-center justify-between gap-3 border-b border-[#292629] pb-3 mb-4">
                <span className="font-mono text-xs font-bold tracking-wider text-[#FF453A]">
                  PROJECT_0{index + 1}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#AAA6A3] bg-[#080808] px-2 py-1 border border-[#292629]">
                  {project.status}
                </span>
              </div>

              <h3
                className="font-display font-bold text-xl sm:text-2xl text-[#F2F0EB] group-hover:text-[#FF453A] transition-colors mb-2 leading-snug tracking-tight"
                style={{ fontFamily: "'Barlow Condensed', 'Anton', sans-serif" }}
              >
                {project.title}
              </h3>
              <div className="font-mono text-[10px] text-[#AAA6A3] mb-4 uppercase tracking-wider">
                {project.event ?? project.category}
              </div>
              <p className="text-sm text-[#AAA6A3] leading-relaxed mb-5">
                {project.description}
              </p>

              {project.techStack.length > 0 ? (
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-2 py-1 bg-[#18181b] text-[#AAA6A3] border border-[#292629]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="font-mono text-[10px] text-[#666362] mb-5">
                  TECH STACK // NOT PROVIDED
                </p>
              )}

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-4 border-t border-[#292629]">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial-primary group/demo px-4 py-2.5 text-[10px]"
                  >
                    <Globe2 className="h-3.5 w-3.5" />
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial-secondary px-4 py-2.5 text-[10px]"
                    aria-label={`${project.title} GitHub repository`}
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="ml-auto font-mono text-[10px] uppercase tracking-wider text-[#AAA6A3] hover:text-[#FF453A] transition-colors"
                >
                  Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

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
            onClick={(event) => event.stopPropagation()}
          >
            <div className="corner-bracket corner-bracket-tl" />
            <div className="corner-bracket corner-bracket-tr" />
            <div className="corner-bracket corner-bracket-bl" />
            <div className="corner-bracket corner-bracket-br" />

            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#292629]">
              <div className="font-mono text-xs text-[#FF453A] uppercase tracking-wider flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#FF453A]" />
                <span>PROJECT // {selectedProject.id}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="font-mono text-xs text-[#AAA6A3] hover:text-[#FF453A] flex items-center gap-1 uppercase"
                aria-label="Close project details"
              >
                <span>Close</span>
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
            <p className="font-mono text-xs text-[#AAA6A3] mb-5">
              {selectedProject.event ?? selectedProject.category}
            </p>
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-mono text-xs text-[#FF453A] uppercase tracking-wider mb-1.5 font-semibold">
                  Project overview
                </h4>
                <p className="text-[#F2F0EB] leading-relaxed bg-[#080808] p-4 border border-[#292629]">
                  {selectedProject.description}
                </p>
              </div>
              <div>
                <h4 className="font-mono text-xs text-[#FF453A] uppercase tracking-wider mb-1.5 font-semibold">
                  Experience
                </h4>
                <p className="text-[#F2F0EB] leading-relaxed bg-[#080808] p-4 border border-[#292629]">
                  {selectedProject.learned}
                </p>
              </div>
              {selectedProject.techStack.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs text-[#FF453A] uppercase tracking-wider mb-1.5 font-semibold">
                    Verified stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span key={tech} className="font-mono text-xs px-3 py-1 bg-[#080808] border border-[#292629] text-[#F2F0EB]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              {selectedProject.liveUrl && (
                <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-editorial-primary px-4 py-2.5 text-[10px]">
                  <Globe2 className="h-3.5 w-3.5" /> Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {selectedProject.githubUrl && (
                <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-editorial-secondary px-4 py-2.5 text-[10px]">
                  <GithubIcon className="h-3.5 w-3.5" /> GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
