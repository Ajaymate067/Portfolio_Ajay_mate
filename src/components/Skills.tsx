import SectionHeading from '@/components/ui/SectionHeading';
import { skillCategories } from '@/data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="section-wrapper-editorial bg-transparent border-b border-[#292629]">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          idPrefix="03"
          label="SKILLS & TOOLKIT"
          title="LEARNING IN PUBLIC."
          subtitle="A transparent snapshot of what I have learned, what I am studying, and the tools I use or explore."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {skillCategories.map((category, categoryIndex) => {
            const CategoryIcon = category.icon;
            return (
              <article
                key={category.id}
                className="editorial-panel group relative flex flex-col p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF453A]/60 hover:shadow-[0_8px_28px_rgba(255,69,58,0.12)]"
              >
                <div className="corner-bracket corner-bracket-tl" />
                <div className="corner-bracket corner-bracket-tr" />
                <div className="corner-bracket corner-bracket-bl" />
                <div className="corner-bracket corner-bracket-br" />

                <div className="flex items-center justify-between gap-3 border-b border-[#292629] pb-4">
                  <div className="flex items-center gap-2.5">
                    <CategoryIcon className="h-4 w-4 text-[#FF453A]" />
                    <h3 className="font-display font-bold text-lg text-[#F2F0EB] uppercase tracking-tight">
                      {category.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] text-[#666362]">0{categoryIndex + 1}</span>
                </div>

                <p className="mt-4 mb-5 text-xs leading-relaxed text-[#AAA6A3]">
                  {category.subtitle}
                </p>

                <ul className="space-y-2.5">
                  {category.skills.map((skill) => {
                    const SkillIcon = skill.icon;
                    return (
                      <li
                        key={skill.name}
                        className="group/skill flex items-center gap-3 border border-[#292629] bg-[#080808]/80 px-3 py-3 transition-colors hover:border-[#FF453A]/50"
                      >
                        <SkillIcon className="h-4 w-4 shrink-0 text-[#FF453A]" />
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-[#F2F0EB]">{skill.name}</span>
                          <span className="mt-0.5 block font-mono text-[10px] leading-relaxed text-[#777270]">
                            {skill.tag}
                          </span>
                        </span>
                        <span className="h-1.5 w-1.5 shrink-0 bg-[#FF453A]/60 transition-all group-hover/skill:scale-125 group-hover/skill:bg-[#FF453A]" />
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-auto pt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#777270]">
                  <span className="h-1.5 w-1.5 animate-pulse bg-[#FF453A]" />
                  {category.id === 'learned' ? 'FOUNDATION' : category.id === 'learning' ? 'IN PROGRESS' : 'WORKBENCH'}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
