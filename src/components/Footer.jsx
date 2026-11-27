import React from 'react';
import { 
  ArrowUp, 
  Code2, 
  FileText, 
  Download,
  Mail,
  Heart
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { LinkedInIcon, GitHubIcon, LeetCodeIcon, CodeChefIcon } from './Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800 text-left">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center font-bold text-sm tracking-tight">
                VJ
              </div>
              <span className="font-bold text-white text-base tracking-tight">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Aspiring Software Development Engineer & Full-Stack Developer specializing in Java, React, Node.js, and relational database systems.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
              <span>Salem, Tamil Nadu, India</span>
              <span>•</span>
              <a href={`mailto:${personalInfo.email}`} className="text-brand-400 hover:underline">
                {personalInfo.email}
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold block">
              Quick Navigation
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              <a href="#projects" className="hover:text-white transition-colors">Projects</a>
              <a href="#education" className="hover:text-white transition-colors">Education</a>
              <a href="#certifications" className="hover:text-white transition-colors">Certifications</a>
              <a href="#achievements" className="hover:text-white transition-colors">Achievements</a>
              <a href="#profiles" className="hover:text-white transition-colors">Coding Profiles</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>

          {/* Col 3: Social & Resume */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold block">
              Profiles & Resume
            </span>
            <div className="flex items-center gap-2.5">
              <a
                href={personalInfo.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-brand-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon className="w-4 h-4 text-inherit" />
              </a>
              <a
                href={personalInfo.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="GitHub profile"
              >
                <GitHubIcon className="w-4 h-4 text-inherit" />
              </a>
              <a
                href={personalInfo.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-amber-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="LeetCode profile"
              >
                <LeetCodeIcon className="w-4 h-4 text-inherit" />
              </a>
              <a
                href={personalInfo.links.codechef}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-stone-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="CodeChef profile"
              >
                <CodeChefIcon className="w-4 h-4 text-inherit" />
              </a>
            </div>
            <div className="pt-2">
              <a
                href={personalInfo.resumeUrl}
                download="Vishwa_J_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-brand-400" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} Vishwa J. All rights reserved. Recruiter-Ready Portfolio.
          </div>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
