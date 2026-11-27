import React, { useState } from 'react';
import { 
  Award, 
  Building2, 
  ExternalLink, 
  CheckCircle2, 
  Terminal, 
  Eye, 
  Filter,
  Sparkles,
  FileCheck
} from 'lucide-react';
import { certificationsData } from '../data/portfolioData';
import CertificateModal from './CertificateModal';

// Certificate Card Component with Image Thumbnail & Graceful Fallback
function CertificateCard({ cert, onSelect }) {
  const [thumbnailError, setThumbnailError] = useState(false);

  return (
    <div className="bg-[#FAFAFC] rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between card-hover hover:border-slate-300 relative group text-left">
      <div>
        {/* Certificate Thumbnail Area */}
        <div className="relative aspect-[16/10] w-full rounded-xl bg-slate-100 border border-slate-200/80 mb-4 overflow-hidden flex items-center justify-center">
          {!thumbnailError ? (
            <img
              src={`/assets/certificates/${cert.id}.jpg`}
              alt={`${cert.title} certificate thumbnail`}
              onError={() => setThumbnailError(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full p-4 flex flex-col justify-between bg-gradient-to-br from-slate-50 to-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-slate-400">
                  {cert.issuer}
                </span>
                <Award className="w-4 h-4 text-brand-600" />
              </div>
              <div className="text-xs font-bold text-slate-800 line-clamp-2">
                {cert.title}
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span>Vishwa J</span>
                <span className="text-emerald-600 font-semibold flex items-center gap-0.5">
                  <CheckCircle2 className="w-2.5 h-2.5" /> Verified
                </span>
              </div>
            </div>
          )}

          {/* Hover Overlay */}
          <button
            onClick={() => onSelect(cert)}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-white text-xs font-semibold"
            aria-label={`View certificate for ${cert.title}`}
          >
            <Eye className="w-4 h-4" />
            <span>Open Lightbox</span>
          </button>
        </div>

        {/* Organization & Category Tag */}
        <div className="flex items-center justify-between mb-2.5 gap-2">
          <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 text-[11px] font-semibold font-mono shadow-xs truncate">
            {cert.issuer}
          </span>
          <span className="text-[10px] font-mono text-brand-600 font-semibold bg-brand-50 px-2 py-0.5 rounded shrink-0">
            {cert.tag}
          </span>
        </div>

        {/* Certificate Title */}
        <h3 className="text-sm font-bold text-slate-900 group-hover:text-brand-600 transition-colors tracking-tight leading-snug mb-2">
          {cert.title}
        </h3>

        {/* Core Focus / Highlight */}
        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-4">
          {cert.highlight}
        </p>
      </div>

      {/* Action Button: View Certificate */}
      <div className="pt-3 border-t border-slate-200/60">
        <button
          onClick={() => onSelect(cert)}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-900 hover:text-white border border-slate-200 text-slate-800 text-xs font-semibold transition-all duration-200 shadow-xs group/btn focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <Eye className="w-3.5 h-3.5 text-slate-500 group-hover/btn:text-white transition-colors" />
          <span>View Certificate</span>
        </button>
      </div>

    </div>
  );
}

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  // Filter categories
  const filterOptions = ['All', 'Programming', 'Cloud', 'Database', 'Web Development', 'AI & ML', 'Networking & Security', 'Design & UX', 'Emerging Tech', 'Data'];

  const filteredCertifications = activeFilter === 'All'
    ? certificationsData
    : certificationsData.filter((c) => c.category === activeFilter);

  return (
    <section id="certifications" className="py-20 bg-white border-b border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="flex flex-col items-start space-y-2 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono font-semibold">
              <Terminal className="w-3.5 h-3.5 text-brand-600" />
              <span>05 // VERIFIED CREDENTIALS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Certifications & Badges
            </h2>
            <p className="text-slate-500 text-sm max-w-xl">
              Professional credentials completed across Java programming, Cloud, Machine Learning, HCI, and Full-Stack development.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-400 self-start md:self-auto">
            {certificationsData.length} Verified Certificates
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-4 mb-8 scrollbar-none text-left">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                activeFilter === filter
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 border border-slate-200/60'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCertifications.map((cert) => (
            <CertificateCard
              key={cert.id}
              cert={cert}
              onSelect={setSelectedCert}
            />
          ))}
        </div>

      </div>

      {/* Certificate Lightbox Modal */}
      <CertificateModal
        certificate={selectedCert}
        isOpen={!!selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
