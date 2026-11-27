import React from 'react';
import { 
  GraduationCap, 
  Building2, 
  MapPin, 
  Calendar, 
  Award, 
  Terminal,
  BookOpen
} from 'lucide-react';
import { educationData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-20 bg-[#FBFBFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono font-semibold">
            <Terminal className="w-3.5 h-3.5 text-brand-600" />
            <span>04 // ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Education
          </h2>
          <p className="text-slate-500 text-sm max-w-xl">
            Formal education timeline covering engineering degree and secondary schooling milestones.
          </p>
        </div>

        {/* Polished Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 md:pl-10 space-y-8 before:absolute before:left-2 sm:before:left-3 md:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
          {educationData.map((edu, idx) => (
            <div key={idx} className="relative group text-left">
              
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-6 sm:-left-8 md:-left-10 top-1.5 w-5 h-5 rounded-full bg-white border-4 border-brand-600 shadow-sm group-hover:scale-110 group-hover:border-slate-900 transition-all" />

              {/* Education Card */}
              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-soft card-hover hover:border-slate-300">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                        {edu.degree}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-brand-700 text-xs font-mono font-bold">
                        {edu.score}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-600 font-medium">
                      <span className="text-slate-900 font-semibold">{edu.institution}</span>
                      <span className="text-slate-300 hidden sm:inline">•</span>
                      <span className="flex items-center gap-1 text-slate-500">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  {/* Year / Period Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 text-xs font-mono font-semibold self-start sm:self-auto shrink-0">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{edu.period}</span>
                  </div>
                </div>

                {/* Highlights / Notes */}
                {edu.highlights && edu.highlights.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    {edu.highlights.map((item, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0 mt-1.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
