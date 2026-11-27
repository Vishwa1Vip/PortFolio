import React from 'react';
import { 
  GraduationCap, 
  Layers, 
  Code, 
  Database, 
  ShieldCheck, 
  Cpu, 
  GitBranch,
  Terminal
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  const { about } = personalInfo;

  const highlights = [
    {
      icon: GraduationCap,
      label: "Education",
      value: "B.E. Computer Science Engineering",
      sub: "Sona College of Technology (2023–2027)"
    },
    {
      icon: Layers,
      label: "Primary Development",
      value: "Full-Stack Web Development",
      sub: "React, Node.js, Express.js"
    },
    {
      icon: Code,
      label: "Programming",
      value: "Java, Python",
      sub: "Data Structures & Core OOP"
    },
    {
      icon: Database,
      label: "Database",
      value: "MySQL",
      sub: "Relational Schema & Queries"
    }
  ];

  const focusAreas = [
    {
      icon: ShieldCheck,
      title: "Security & Validation",
      desc: "Building reliable input validation, multi-stage approval hierarchies, and transactional integrity."
    },
    {
      icon: Cpu,
      title: "Scalable Logic",
      desc: "Designing conflict-free scheduling routines and modular API structures in Node.js and Java."
    },
    {
      icon: GitBranch,
      title: "Full-Stack Integration",
      desc: "Bridging responsive React interfaces with robust backend endpoints and relational MySQL databases."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white border-y border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono font-semibold">
            <Terminal className="w-3.5 h-3.5 text-brand-600" />
            <span>01 // BACKGROUND & PROFILE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            About Vishwa
          </h2>
          <p className="text-slate-500 text-sm max-w-xl">
            Passionate software developer focusing on core computer science foundations and scalable web systems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Natural Narrative */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
              <h3 className="text-base font-semibold text-slate-900">
                Summary & Career Objective
              </h3>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base font-medium">
                {about.lead}
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                {about.description}
              </p>
            </div>

            {/* Core Architectural Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {focusAreas.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div 
                    key={idx} 
                    className="p-4 rounded-xl bg-white border border-slate-200/90 shadow-xs hover:border-slate-300 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-100 text-brand-600 flex items-center justify-center mb-3">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 mb-1">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-normal">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Visual Information Panel */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-7 shadow-soft-lg space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="space-y-0.5">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">
                    Candidate Profile
                  </span>
                  <h3 className="text-base font-bold text-white">
                    Technical Summary
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-slate-800 text-emerald-400 text-xs font-mono">
                  Verified Data
                </span>
              </div>

              {/* Information Cards Grid */}
              <div className="space-y-3.5">
                {highlights.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/60 hover:bg-slate-800 transition-colors flex items-start gap-3.5 text-left"
                    >
                      <div className="w-9 h-9 rounded-lg bg-slate-700/60 text-brand-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block leading-none mb-1">
                          {item.label}
                        </span>
                        <div className="text-sm font-semibold text-white tracking-tight">
                          {item.value}
                        </div>
                        <div className="text-xs text-slate-400 font-mono mt-0.5 truncate">
                          {item.sub}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Recruiter Note */}
              <div className="pt-2 text-left border-t border-slate-800/80">
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong className="text-slate-300 font-semibold">Recruiter Highlights:</strong> Strong academic foundation in Java & Python, hands-on full-stack development experience, and proven competitive problem-solving capabilities.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
