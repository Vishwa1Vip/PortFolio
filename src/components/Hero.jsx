import React, { useState } from 'react';
import { 
  ArrowRight, 
  FileText, 
  Download,
  Mail, 
  MapPin, 
  Code2, 
  Sparkles,
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { LinkedInIcon, GitHubIcon, LeetCodeIcon, CodeChefIcon } from './Icons';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background Subtle Grid Texture */}
      <div 
        className="absolute inset-0 -z-10 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#0f172a 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Content (Left column) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200/80 text-slate-700 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Aspiring Software Development Engineer</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500 font-mono">2023–2027</span>
            </div>

            {/* Name and Title */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                {personalInfo.name}
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-brand-600 tracking-tight">
                {personalInfo.title}
              </p>
            </div>

            {/* Value Proposition */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-normal">
              &ldquo;{personalInfo.tagline}&rdquo;
            </p>

            {/* Location & Quick Meta */}
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 pt-1">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span>{personalInfo.location}</span>
              </div>
              <span className="text-slate-300 hidden sm:inline">•</span>
              <div className="flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-slate-400" />
                <span>Java, Python & Full-Stack Web Development</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-brand-600 text-white text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.resumeUrl}
                download="Vishwa_J_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-sm font-semibold transition-all duration-200 shadow-xs hover:border-slate-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <Download className="w-4 h-4 text-slate-600" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <Mail className="w-4 h-4 text-slate-500" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Verified Social Profile Link Badges */}
            <div className="pt-4 border-t border-slate-100">
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-400 block mb-3 font-mono">
                Connect & Verified Profiles
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={personalInfo.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 hover:text-brand-600 hover:border-brand-200 transition-colors shadow-xs"
                >
                  <LinkedInIcon className="w-3.5 h-3.5 text-[#0A66C2]" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>

                <a
                  href={personalInfo.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 hover:text-slate-900 hover:border-slate-300 transition-colors shadow-xs"
                >
                  <GitHubIcon className="w-3.5 h-3.5 text-slate-900" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>

                <a
                  href={personalInfo.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 hover:text-[#FFA116] hover:border-amber-200 transition-colors shadow-xs"
                >
                  <LeetCodeIcon className="w-3.5 h-3.5 text-[#FFA116]" />
                  <span>LeetCode</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>

                <a
                  href={personalInfo.links.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 hover:text-[#5B4638] hover:border-stone-300 transition-colors shadow-xs"
                >
                  <CodeChefIcon className="w-3.5 h-3.5 text-[#5B4638]" />
                  <span>CodeChef</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </div>
            </div>

          </div>

          {/* Profile Photo & Quick Highlights Card (Right Column) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm bg-white rounded-3xl border border-slate-200/90 p-6 shadow-soft hover:shadow-soft-lg transition-all duration-300">
              
              {/* Profile Photo Container */}
              <div className="relative aspect-square w-full rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100 border border-slate-200/60 overflow-hidden flex flex-col items-center justify-center p-4">
                
                {/* Attempt to load user photo from /assets/vishwa-profile.jpg */}
                {!imgError ? (
                  <img
                    src="/assets/vishwa-profile.jpg"
                    alt="Vishwa J - Software Developer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  /* Elegant Fallback Monogram Avatar if photo is not yet placed */
                  <div className="flex flex-col items-center justify-center text-center space-y-3 p-4">
                    <div className="w-24 h-24 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-extrabold text-3xl shadow-md border-2 border-white">
                      VJ
                    </div>
                    <div>
                      <h2 className="font-bold text-slate-900 text-base">Vishwa J</h2>
                      <p className="text-xs text-slate-500 font-mono">B.E. Computer Science</p>
                    </div>
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-medium">
                      <span>Sona College of Technology</span>
                    </div>
                  </div>
                )}

                {/* Floating status tag */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-xl px-3 py-2 flex items-center justify-between text-xs shadow-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span className="font-medium text-slate-800">SDE / Full-Stack</span>
                  </div>
                  <span className="text-slate-400 font-mono text-[11px]">Salem, India</span>
                </div>
              </div>

              {/* Recruiter Quick Snapshot Info */}
              <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-left">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Degree</span>
                  <span className="text-xs font-semibold text-slate-800">B.E. CSE</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">CGPA</span>
                  <span className="text-xs font-semibold text-slate-800">7.42 / 10</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Focus</span>
                  <span className="text-xs font-semibold text-slate-800">Full-Stack Dev</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Language</span>
                  <span className="text-xs font-semibold text-slate-800">Java & Python</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
