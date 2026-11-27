import React, { useEffect, useState } from 'react';
import { 
  X, 
  Award, 
  Building2, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  FileCheck,
  ImageIcon,
  Maximize2
} from 'lucide-react';

export default function CertificateModal({ certificate, isOpen, onClose }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setImgError(false);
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

  if (!isOpen || !certificate) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
    >
      <div 
        className="relative w-full max-w-3xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto text-left flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Lightbox Header */}
        <div className="p-5 sm:p-6 bg-slate-50 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-brand-700 text-xs font-mono font-semibold">
                {certificate.issuer}
              </span>
              <span className="text-xs font-mono text-slate-400">
                {certificate.category}
              </span>
            </div>
            <h2 id="cert-modal-title" className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {certificate.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            aria-label="Close certificate lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Display / Viewer */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          
          {/* Certificate Image or Rendered Document Frame */}
          {!imgError ? (
            <div className="relative w-full rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden shadow-inner flex items-center justify-center min-h-[300px]">
              <img
                src={`/assets/certificates/${certificate.id}.jpg`}
                alt={`${certificate.title} Certificate`}
                onError={() => setImgError(true)}
                className="w-full h-auto max-h-[500px] object-contain"
              />
            </div>
          ) : (
            <div className="relative w-full min-h-[280px] sm:min-h-[340px] rounded-2xl bg-gradient-to-br from-slate-50 via-white to-slate-100 border-2 border-slate-200 shadow-inner p-6 sm:p-8 flex flex-col justify-between items-center text-center">
              
              {/* Top Certificate Watermark */}
              <div className="w-full flex items-center justify-between border-b border-slate-200/80 pb-4">
                <div className="flex items-center gap-2">
                  <Award className="w-6 h-6 text-brand-600" />
                  <span className="font-bold text-xs uppercase tracking-widest text-slate-800 font-mono">
                    Certificate of Completion
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified
                </span>
              </div>

              {/* Certificate Body Content */}
              <div className="my-6 space-y-2 max-w-lg">
                <span className="text-xs text-slate-400 font-mono uppercase tracking-wider block">
                  Awarded to
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Vishwa J
                </div>
                <p className="text-xs sm:text-sm text-slate-500">
                  For successful completion of coursework and evaluation in
                </p>
                <div className="text-base sm:text-lg font-bold text-brand-700 pt-1">
                  {certificate.title}
                </div>
                <div className="text-xs font-semibold text-slate-700">
                  Issued by {certificate.issuer}
                </div>
              </div>

              {/* Certificate Bottom Bar */}
              <div className="w-full pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
                <div className="flex items-center gap-1.5 font-mono text-[11px]">
                  <ShieldCheck className="w-4 h-4 text-brand-600" />
                  <span>Academic & Industry Credential</span>
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  Recipient: Vishwa J
                </span>
              </div>

            </div>
          )}

          {/* Competency & Highlight Info */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-left">
            <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 block">
              Core Competency & Curriculum Focus
            </span>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              {certificate.highlight}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-100 flex items-start gap-2 text-[11px] text-blue-900 text-left">
            <FileCheck className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5" />
            <span>
              Image assets can be added to <code className="font-mono bg-white px-1 py-0.5 rounded border border-blue-200">public/assets/certificates/{certificate.id}.jpg</code> to automatically display your scanned certificate in this lightbox.
            </span>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          <span className="text-xs text-slate-500 font-mono hidden sm:inline">
            Official Certification
          </span>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            Close Lightbox
          </button>
        </div>

      </div>
    </div>
  );
}
