import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import { educationData } from '@/data/portfolio';
import { GraduationCap, MapPin, Calendar, BookOpen, CheckCircle } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="section-wrapper-editorial bg-[#080808] border-b border-[#292629]">
      <div className="mx-auto max-w-[1280px]">
        {/* Section Heading */}
        <SectionHeading
          idPrefix="02"
          label="EDUCATION"
          title="ACADEMIC FOUNDATION"
          subtitle="Formal engineering education in computer science, artificial intelligence, and software development foundations."
        />

        {/* Education Timeline / Detailed Card */}
        <div className="relative">
          {/* Subtle Vertical Timeline Track on Desktop */}
          <div className="hidden md:block absolute left-8 top-8 bottom-8 w-[1px] bg-[#292629]" />

          <div className="relative md:pl-20">
            {/* Timeline Marker Dot */}
            <div className="hidden md:flex absolute left-[26px] top-8 w-4 h-4 rounded-full bg-[#111113] border-2 border-[#FF453A] items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF453A]" />
            </div>

            <div className="editorial-panel p-6 sm:p-9 relative">
              <div className="corner-bracket corner-bracket-tl" />
              <div className="corner-bracket corner-bracket-tr" />
              <div className="corner-bracket corner-bracket-bl" />
              <div className="corner-bracket corner-bracket-br" />

              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#292629]">
                <div>
                  <div className="flex items-center gap-2 mb-2 font-mono text-xs text-[#FF453A] uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 bg-[#FF453A]" />
                    <span>DEGREE PROGRAMME</span>
                  </div>
                  <h3
                    className="font-display font-extrabold text-2xl sm:text-3xl text-[#F2F0EB] uppercase tracking-tight"
                    style={{ fontFamily: "'Barlow Condensed', 'Anton', sans-serif" }}
                  >
                    {educationData.degree}
                  </h3>
                  <div className="text-sm sm:text-base text-[#AAA6A3] mt-1 font-mono">
                    {educationData.branch} — Specialization in {educationData.specialization}
                  </div>
                </div>

                {/* Status Badges */}
                <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 font-mono text-xs">
                  <span className="px-3 py-1 bg-[#18181b] border border-[#292629] text-[#F2F0EB] uppercase tracking-wider">
                    {educationData.currentStatus}
                  </span>
                  <span className="px-3 py-1 bg-[#FF453A]/10 border border-[#FF453A]/40 text-[#FF453A] uppercase tracking-wider">
                    Expected Graduation: {educationData.expectedGraduation}
                  </span>
                </div>
              </div>

              {/* Institution & Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6 pb-6 border-b border-[#292629]">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded bg-[#18181b] border border-[#292629] flex items-center justify-center text-[#FF453A] flex-shrink-0 mt-0.5">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-[#666362] uppercase tracking-wider block">
                      INSTITUTION
                    </span>
                    <span className="text-base font-semibold text-[#F2F0EB] block">
                      {educationData.institution}
                    </span>
                    <span className="text-xs text-[#AAA6A3]">
                      Undergraduate Engineering Department
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded bg-[#18181b] border border-[#292629] flex items-center justify-center text-[#FF453A] flex-shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-[#666362] uppercase tracking-wider block">
                      LOCATION
                    </span>
                    <span className="text-base font-semibold text-[#F2F0EB] block">
                      {educationData.location}
                    </span>
                    <span className="text-xs text-[#AAA6A3] font-mono">
                      Campus Timeline: {educationData.period}
                    </span>
                  </div>
                </div>
              </div>

              {/* Coursework Focus */}
              <div>
                <div className="flex items-center gap-2 mb-4 font-mono text-xs text-[#FF453A] uppercase tracking-wider">
                  <BookOpen className="w-4 h-4" />
                  <span>CURRICULUM &amp; FOUNDATIONAL FOCUS</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {educationData.courseworkHighlights.map((topic, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-[#080808] border border-[#292629] flex items-center gap-2.5 text-xs sm:text-sm text-[#F2F0EB]"
                    >
                      <CheckCircle className="w-4 h-4 text-[#FF453A] flex-shrink-0" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Note on Academic Transparency */}
              <div className="mt-6 pt-4 border-t border-[#292629] flex items-center justify-between text-[11px] font-mono text-[#666362]">
                <span>STATUS: ENROLLED · FIRST-YEAR UNDERGRADUATE</span>
                <span>NO INVENTED GRADES OR CLAIMS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
