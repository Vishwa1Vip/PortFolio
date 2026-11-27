import React from 'react';
import { 
  Trophy, 
  Target, 
  Crown, 
  Terminal, 
  Sparkles,
  Flame,
  Award
} from 'lucide-react';
import { achievementsData } from '../data/portfolioData';

export default function Achievements() {
  const getAchievementIcon = (category) => {
    switch (category) {
      case 'Hackathon':
        return Flame;
      case 'Competition':
        return Trophy;
      case 'Leadership & Sports':
        return Crown;
      default:
        return Award;
    }
  };

  return (
    <section id="achievements" className="py-20 bg-[#FBFBFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono font-semibold">
            <Terminal className="w-3.5 h-3.5 text-brand-600" />
            <span>06 // RECOGNITION & HONORS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Key Achievements
          </h2>
          <p className="text-slate-500 text-sm max-w-xl">
            Demonstrated excellence across competitive hackathons, collegiate aptitude contests, and strategic chess coaching.
          </p>
        </div>

        {/* Achievements Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {achievementsData.map((item) => {
            const Icon = getAchievementIcon(item.category);
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-soft card-hover hover:border-slate-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Badge & Category */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold font-mono">
                      {item.badge}
                    </span>
                  </div>

                  {/* Achievement Title */}
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-2.5">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Footer Tag */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>Category: {item.category}</span>
                  <span className="text-emerald-600 font-semibold flex items-center gap-1">
                    Verified
                  </span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
