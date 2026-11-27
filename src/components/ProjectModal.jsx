import React, { useEffect, useState } from 'react';
import { 
  X, 
  Layers, 
  Target, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight, 
  Cpu, 
  Database, 
  Layout, 
  Sparkles,
  Workflow,
  ImageIcon,
  ShieldAlert,
  Compass,
  FileCheck,
  Calendar,
  Users,
  Building,
  Clock,
  Send,
  Bell,
  MailCheck,
  ShieldCheck
} from 'lucide-react';
import { SendGridIcon } from './Icons';

// Custom Conceptual Visual Diagram for Each Project
function ProjectArchitectureDiagram({ projectId }) {
  if (projectId === 'smart-classroom-timetable') {
    return (
      <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Workflow className="w-4 h-4 text-brand-400" />
            <span className="text-xs font-mono font-bold tracking-wider text-slate-200 uppercase">
              Conceptual Scheduling Engine Flowchart
            </span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-slate-800 px-2 py-0.5 rounded">
            Conflict-Free Matrix
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-center">
          {/* Step 1 */}
          <div className="p-3 rounded-xl bg-slate-800 border border-slate-700/80 space-y-1.5">
            <div className="w-7 h-7 mx-auto rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold block text-white">1. Input Parameters</span>
            <p className="text-[11px] text-slate-400 leading-tight">
              Faculty availability, room capacities, course lecture/lab hours
            </p>
          </div>

          {/* Step 2 */}
          <div className="p-3 rounded-xl bg-slate-800 border border-slate-700/80 space-y-1.5">
            <div className="w-7 h-7 mx-auto rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Cpu className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold block text-white">2. Constraint Engine</span>
            <p className="text-[11px] text-slate-400 leading-tight">
              Permutation validation, slot clashes, contiguous lab checks
            </p>
          </div>

          {/* Step 3 */}
          <div className="p-3 rounded-xl bg-slate-800 border border-slate-700/80 space-y-1.5">
            <div className="w-7 h-7 mx-auto rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Database className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold block text-white">3. Persistence</span>
            <p className="text-[11px] text-slate-400 leading-tight">
              Normalized MySQL tables storing schedules, faculties, and venues
            </p>
          </div>

          {/* Step 4 */}
          <div className="p-3 rounded-xl bg-slate-800 border border-slate-700/80 space-y-1.5">
            <div className="w-7 h-7 mx-auto rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Layout className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold block text-white">4. Dynamic UI Grid</span>
            <p className="text-[11px] text-slate-400 leading-tight">
              React interactive timetable filtered by faculty, batch, or hall
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'od-attendance-system') {
    return (
      <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Workflow className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-mono font-bold tracking-wider text-slate-200 uppercase">
              Multi-Tier On-Duty Approval Workflow
            </span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-slate-800 px-2 py-0.5 rounded">
            SendGrid Automated
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-center">
          {/* Step 1 */}
          <div className="p-3 rounded-xl bg-slate-800 border border-slate-700/80 space-y-1.5">
            <div className="w-7 h-7 mx-auto rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
              <FileCheck className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold block text-white">1. Student Request</span>
            <p className="text-[11px] text-slate-400 leading-tight">
              Submit event details, dates, and documentation proofs
            </p>
          </div>

          {/* Step 2 */}
          <div className="p-3 rounded-xl bg-slate-800 border border-slate-700/80 space-y-1.5">
            <div className="w-7 h-7 mx-auto rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold block text-white">2. Coordinator Review</span>
            <p className="text-[11px] text-slate-400 leading-tight">
              Class coordinator validates attendance eligibility & endorses
            </p>
          </div>

          {/* Step 3 */}
          <div className="p-3 rounded-xl bg-slate-800 border border-slate-700/80 space-y-1.5">
            <div className="w-7 h-7 mx-auto rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold block text-white">3. HOD Approval</span>
            <p className="text-[11px] text-slate-400 leading-tight">
              Head of Department grants institutional sign-off
            </p>
          </div>

          {/* Step 4 */}
          <div className="p-3 rounded-xl bg-slate-800 border border-slate-700/80 space-y-1.5">
            <div className="w-7 h-7 mx-auto rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <MailCheck className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold block text-white">4. SendGrid Dispatch</span>
            <p className="text-[11px] text-slate-400 leading-tight">
              Instant email notifications sent to student & attendance synced
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Workflow className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-mono font-bold tracking-wider text-slate-200 uppercase">
            Platform Discovery & Registration Pipeline
          </span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-slate-800 px-2 py-0.5 rounded">
          Event Hub
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-center">
        {/* Step 1 */}
        <div className="p-3 rounded-xl bg-slate-800 border border-slate-700/80 space-y-1.5">
          <div className="w-7 h-7 mx-auto rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Building className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold block text-white">1. Event Listing</span>
          <p className="text-[11px] text-slate-400 leading-tight">
            Symposiums, hackathons & workshops posted across TN colleges
          </p>
        </div>

        {/* Step 2 */}
        <div className="p-3 rounded-xl bg-slate-800 border border-slate-700/80 space-y-1.5">
          <div className="w-7 h-7 mx-auto rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center">
            <Calendar className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold block text-white">2. Live Feed & Search</span>
          <p className="text-[11px] text-slate-400 leading-tight">
            Categorized directory with timeline filters & institution tags
          </p>
        </div>

        {/* Step 3 */}
        <div className="p-3 rounded-xl bg-slate-800 border border-slate-700/80 space-y-1.5">
          <div className="w-7 h-7 mx-auto rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
            <Users className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold block text-white">3. Registration</span>
          <p className="text-[11px] text-slate-400 leading-tight">
            Direct entry for individual and team participants
          </p>
        </div>

        {/* Step 4 */}
        <div className="p-3 rounded-xl bg-slate-800 border border-slate-700/80 space-y-1.5">
          <div className="w-7 h-7 mx-auto rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
            <Clock className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold block text-white">4. Schedule Tracker</span>
          <p className="text-[11px] text-slate-400 leading-tight">
            Registered events automatically organized into personal calendar
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ProjectModal({ project, isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');

  // Prevent background body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = 'unset';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const { caseStudy } = project;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      {/* Modal Container */}
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl sm:rounded-3xl shadow-soft-xl border border-slate-200 overflow-hidden my-auto text-left max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 sm:p-8 bg-slate-50 border-b border-slate-200/80 sticky top-0 z-10">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold font-mono">
                  {project.category}
                </span>
                <span className="text-xs text-slate-400 font-mono">Detailed Case Study</span>
              </div>
              <h2 id="case-study-title" className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
                {project.title}
              </h2>
            </div>
            
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tech stack badges */}
          <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-slate-200/60">
            <span className="text-xs font-mono text-slate-400 font-medium">Stack:</span>
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-800 text-xs font-medium font-mono shadow-xs"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 mt-5 overflow-x-auto pb-1 scrollbar-none">
            {[
              { id: 'overview', label: 'Overview & Goals' },
              { id: 'features', label: 'Core Features' },
              { id: 'workflow', label: 'Architecture & Workflow' },
              { id: 'tech', label: 'Tech Stack & Schema' },
              { id: 'challenges', label: 'Challenges & Future Work' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  activeTab === tab.id
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 divide-y divide-slate-100 text-slate-700">
          
          {/* TAB 1: OVERVIEW & GOALS */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Executive Summary */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold uppercase tracking-wider font-mono text-slate-400">
                  Overview
                </h3>
                <p className="text-slate-800 leading-relaxed text-base font-normal">
                  {caseStudy.overview}
                </p>
              </div>

              {/* Problem & Objective Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/70 space-y-2">
                  <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                    <span>Problem</span>
                  </div>
                  <p className="text-xs sm:text-sm text-amber-950/80 leading-relaxed">
                    {caseStudy.problem}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200/70 space-y-2">
                  <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
                    <Target className="w-4 h-4 text-brand-600" />
                    <span>Objective</span>
                  </div>
                  <p className="text-xs sm:text-sm text-blue-950/80 leading-relaxed">
                    {caseStudy.objective}
                  </p>
                </div>
              </div>

              {/* Conceptual Diagram Preview */}
              <div className="pt-2">
                <ProjectArchitectureDiagram projectId={project.id} />
              </div>

              {/* Screenshot Preview Slot */}
              <div className="space-y-2 pt-2">
                <h3 className="text-sm font-bold uppercase tracking-wider font-mono text-slate-400">
                  Application Interface Preview Slot
                </h3>
                <div className="w-full aspect-video sm:aspect-[21/9] rounded-2xl bg-slate-100 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center p-6 text-center">
                  <ImageIcon className="w-8 h-8 text-slate-400 mb-2" />
                  <span className="text-xs font-semibold text-slate-700">
                    Project Screenshot Slot
                  </span>
                  <p className="text-[11px] text-slate-500 max-w-sm mt-1">
                    Interface snapshots for {project.title} can be mounted directly into public assets.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CORE FEATURES */}
          {activeTab === 'features' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-sm font-bold uppercase tracking-wider font-mono text-slate-400">
                  Core Features
                </h3>
                <p className="text-xs text-slate-500">
                  Engineered modules handling business rules, validation constraints, and user workflows.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {caseStudy.coreFeatures.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3.5 hover:border-slate-300 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">
                        {feat.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: WORKFLOW DIAGRAM */}
          {activeTab === 'workflow' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-sm font-bold uppercase tracking-wider font-mono text-slate-400">
                  System Workflow
                </h3>
                <p className="text-xs text-slate-500">
                  Sequential operational pipeline and data lifecycle.
                </p>
              </div>

              {/* Conceptual Diagram */}
              <ProjectArchitectureDiagram projectId={project.id} />

              {/* Multi-Step Pipeline List */}
              <div className="space-y-3 pt-2">
                {caseStudy.systemWorkflow.map((step, idx) => (
                  <div
                    key={idx}
                    className="relative p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex items-start gap-4 hover:border-brand-300 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">
                      {step.step}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-bold text-slate-900">
                          {step.title}
                        </h4>
                        <span className="text-[10px] font-mono text-slate-400">
                          Step {idx + 1}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: TECH STACK & SCHEMA */}
          {activeTab === 'tech' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-sm font-bold uppercase tracking-wider font-mono text-slate-400">
                  Technology Stack
                </h3>
                <p className="text-xs text-slate-500">
                  Architectural decomposition across frontend, backend, and data persistence layers.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {caseStudy.techStackDetails.frontend && (
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase font-mono tracking-wider">
                      <Layout className="w-4 h-4 text-brand-600" />
                      <span>Frontend</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {caseStudy.techStackDetails.frontend}
                    </p>
                  </div>
                )}

                {caseStudy.techStackDetails.backend && (
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase font-mono tracking-wider">
                      <Cpu className="w-4 h-4 text-brand-600" />
                      <span>Backend</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {caseStudy.techStackDetails.backend}
                    </p>
                  </div>
                )}

                {caseStudy.techStackDetails.notification && (
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase font-mono tracking-wider">
                      <Sparkles className="w-4 h-4 text-brand-600" />
                      <span>Email Service</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {caseStudy.techStackDetails.notification}
                    </p>
                  </div>
                )}

                {caseStudy.techStackDetails.database && (
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase font-mono tracking-wider">
                      <Database className="w-4 h-4 text-brand-600" />
                      <span>Database</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {caseStudy.techStackDetails.database}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: CHALLENGES & ROADMAP */}
          {activeTab === 'challenges' && (
            <div className="space-y-6">
              {/* Engineering Challenges */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <ShieldAlert className="w-4 h-4 text-amber-600" />
                  <span>Challenges</span>
                </div>
                <div className="space-y-2">
                  {caseStudy.challenges.map((challenge, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5"></span>
                      <span>{challenge}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Future Improvements */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <Compass className="w-4 h-4 text-brand-600" />
                  <span>Future Improvements</span>
                </div>
                <div className="space-y-2">
                  {caseStudy.futureImprovements.map((imp, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100 text-xs text-blue-950 leading-relaxed flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                      <span>{imp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between gap-4">
          <div className="text-xs text-slate-500 font-mono hidden sm:block">
            Verified Development Project
          </div>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            Close Case Study
          </button>
        </div>

      </div>
    </div>
  );
}
