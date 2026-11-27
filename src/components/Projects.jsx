import React, { useState } from 'react';
import { 
  FolderGit2, 
  ArrowRight, 
  ExternalLink, 
  Layers, 
  Sparkles, 
  Calendar,
  Terminal,
  Cpu,
  CheckCircle,
  Clock
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 bg-white border-b border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="flex flex-col items-start space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono font-semibold">
              <Terminal className="w-3.5 h-3.5 text-brand-600" />
              <span>03 // FEATURED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Engineering Projects
            </h2>
            <p className="text-slate-500 text-sm max-w-xl">
              Web applications and workflow platforms built with React, Node.js, and relational databases. Click on any project to explore the deep-dive architectural case study.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-400">
            Showing {projectsData.length} Featured Systems
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {projectsData.map((project, index) => (
            <div
              key={project.id}
              className="group bg-[#FAFAFC] rounded-3xl border border-slate-200 p-6 flex flex-col justify-between card-hover hover:border-slate-300 relative overflow-hidden"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Category & Index Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-brand-700 text-[11px] font-semibold font-mono shadow-xs">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-300 group-hover:text-slate-500 transition-colors">
                    0{index + 1}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors tracking-tight leading-snug mb-3">
                  {project.title}
                </h3>

                {/* One-Line Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tech Tags */}
                <div className="pt-4 border-t border-slate-200/60 mb-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white border border-slate-200/80 text-slate-700 text-[11px] font-mono font-medium shadow-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Trigger Button: View Case Study */}
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-brand-600 text-white text-xs font-semibold transition-all duration-200 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Recruiter Callout */}
        <div className="mt-12 p-6 rounded-2xl bg-slate-50 border border-slate-200/80 text-left flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-xs font-bold uppercase font-mono tracking-wider text-slate-700">
              Architecture & Technical Authenticity
            </h4>
            <p className="text-xs text-slate-500 max-w-2xl">
              Each project includes complete architectural workflows, database schemas, constraint parameters, and future enhancement paths. No unverified third-party repositories or statistics are included.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50 shrink-0 shadow-xs"
          >
            <span>Inquire About Code</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>

      {/* Case Study Modal Instance */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
