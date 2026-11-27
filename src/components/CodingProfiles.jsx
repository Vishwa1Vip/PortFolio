import React from 'react';
import { 
  Terminal, 
  Code2, 
  ArrowUpRight,
  Flame,
  CheckCircle2
} from 'lucide-react';
import { codingProfilesData } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, CodeChefIcon } from './Icons';

export default function CodingProfiles() {
  const getPlatformIcon = (name) => {
    switch (name) {
      case 'LeetCode':
        return <LeetCodeIcon className="w-6 h-6 text-[#FFA116]" />;
      case 'CodeChef':
        return <CodeChefIcon className="w-6 h-6 text-[#5B4638]" />;
      case 'GitHub':
        return <GitHubIcon className="w-6 h-6 text-slate-900" />;
      default:
        return <Code2 className="w-6 h-6 text-brand-600" />;
    }
  };

  return (
    <section id="profiles" className="py-20 bg-white border-b border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono font-semibold">
            <Terminal className="w-3.5 h-3.5 text-brand-600" />
            <span>07 // CODING PROFILES & REPOSITORIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Coding & Problem Solving Profiles
          </h2>
          <p className="text-slate-500 text-sm max-w-xl">
            Direct verified handles on algorithmic problem-solving and version control platforms.
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {codingProfilesData.map((profile) => (
            <div
              key={profile.name}
              className="bg-[#FAFAFC] rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-soft card-hover hover:border-slate-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center">
                    {getPlatformIcon(profile.name)}
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-mono font-semibold shadow-xs">
                    @{profile.username}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-1">
                  {profile.name}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed mb-6 font-normal">
                  {profile.description}
                </p>
              </div>

              {/* Action Button: Visit Profile */}
              <div className="pt-4 border-t border-slate-200/60">
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-brand-600 text-white text-xs font-semibold transition-all duration-200 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 group/btn"
                >
                  <span>Visit {profile.name} Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
