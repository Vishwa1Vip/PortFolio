import React from 'react';
import { 
  Code2, 
  Globe, 
  Database as DatabaseIcon, 
  CheckCircle2, 
  Cpu, 
  Terminal,
  Layers
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';

export default function Skills() {
  const getCategoryIcon = (id) => {
    switch (id) {
      case 'programming':
        return Code2;
      case 'web':
        return Globe;
      case 'database':
        return DatabaseIcon;
      case 'interest':
        return Layers;
      default:
        return Layers;
    }
  };

  return (
    <section id="skills" className="py-20 bg-[#FBFBFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono font-semibold">
            <Terminal className="w-3.5 h-3.5 text-brand-600" />
            <span>02 // TECHNICAL STACK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Technical Skills
          </h2>
          <p className="text-slate-500 text-sm max-w-xl">
            Core competencies across modern programming languages, full-stack web engineering, and relational database systems.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {skillsData.categories.map((category) => {
            const Icon = getCategoryIcon(category.id);
            return (
              <div
                key={category.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-soft card-hover flex flex-col justify-between"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-brand-600 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 font-semibold px-2 py-0.5 rounded bg-slate-50 border border-slate-100">
                      {category.skills.length} Technologies
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {category.name}
                  </h3>

                  <p className="text-xs text-slate-500 leading-relaxed mb-6">
                    {category.description}
                  </p>
                </div>

                {/* Skill Chips */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <div
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-slate-800 text-xs font-semibold font-mono transition-colors"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Recruiter Transparency Banner */}
        <div className="mt-8 p-4 rounded-xl bg-blue-50/70 border border-blue-100/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left">
          <div className="flex items-center gap-2 text-xs text-blue-900 font-medium">
            <Cpu className="w-4 h-4 text-brand-600 shrink-0" />
            <span>
              All listed technologies reflect practical project implementation, coursework, and competitive problem solving.
            </span>
          </div>
          <a
            href="#projects"
            className="text-xs font-bold text-brand-700 hover:text-brand-800 hover:underline shrink-0"
          >
            See Applied Projects &rarr;
          </a>
        </div>

      </div>
    </section>
  );
}
