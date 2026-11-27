import React, { useState, useEffect } from 'react';
import { 
  X, 
  FileText, 
  Download, 
  ExternalLink, 
  CheckCircle2, 
  Eye,
  Calendar,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  FileType
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const [activePage, setActivePage] = useState(1);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccessType, setDownloadSuccessType] = useState(null);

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
      setDownloadSuccessType(null);
    }
  }, [isOpen, onClose]);

  // Primary action: Download uploaded Word Document (.docx)
  const handleDownloadDocx = async (e) => {
    e?.preventDefault();
    setIsDownloading(true);
    try {
      const response = await fetch('/assets/Vishwa_J_Resume.docx');
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'VISHWA J.docx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
      setDownloadSuccessType('docx');
      setTimeout(() => setDownloadSuccessType(null), 4000);
    } catch (err) {
      console.warn('Fallback to direct link:', err);
      const link = document.createElement('a');
      link.href = '/assets/Vishwa_J_Resume.docx';
      link.download = 'VISHWA J.docx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadSuccessType('docx');
    } finally {
      setIsDownloading(false);
    }
  };

  // Secondary action: Download PDF version
  const handleDownloadPdf = async (e) => {
    e?.preventDefault();
    setIsDownloading(true);
    try {
      const response = await fetch('/assets/Vishwa_J_Resume.pdf');
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'Vishwa_J_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
      setDownloadSuccessType('pdf');
      setTimeout(() => setDownloadSuccessType(null), 4000);
    } catch (err) {
      const link = document.createElement('a');
      link.href = '/assets/Vishwa_J_Resume.pdf';
      link.download = 'Vishwa_J_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadSuccessType('pdf');
    } finally {
      setIsDownloading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div 
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto text-left max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-slate-50 border-b border-slate-200 flex items-start justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-blue-100 text-brand-600 flex items-center justify-center shadow-xs">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="resume-modal-title" className="text-lg font-bold text-slate-900">
                  {personalInfo.name} — Resume
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-mono font-bold border border-blue-200">
                  <ShieldCheck className="w-3 h-3 text-blue-600" />
                  Word (.docx) Available
                </span>
              </div>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                VISHWA J.docx (Official Uploaded Word Document)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
            aria-label="Close resume modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-slate-700">
          
          {/* Quick Profile Summary Bar */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
            <div className="flex flex-wrap items-center justify-between text-xs font-mono text-slate-500 gap-1">
              <span>Candidate:</span>
              <span className="font-bold text-slate-900">{personalInfo.name}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between text-xs font-mono text-slate-500 gap-1">
              <span>Academic Track:</span>
              <span className="font-bold text-brand-600">B.E. CSE (2023–2027) • CGPA 7.42/10</span>
            </div>
            <div className="flex flex-wrap items-center justify-between text-xs font-mono text-slate-500 gap-1">
              <span>Format:</span>
              <span className="font-bold text-slate-800">Microsoft Word (.docx) & PDF</span>
            </div>
          </div>

          {/* Action Download Buttons */}
          <div className="space-y-2.5 pt-1">
            {/* Primary: Word Document Download */}
            <button
              onClick={handleDownloadDocx}
              disabled={isDownloading}
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-[0.99] text-white text-sm font-semibold transition-all duration-200 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>
                {downloadSuccessType === 'docx' 
                  ? 'Downloaded VISHWA J.docx Successfully!' 
                  : 'Download Word Document (.docx)'}
              </span>
            </button>

            {/* Secondary Buttons Row: PDF Download & Open in Tab */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                onClick={handleDownloadPdf}
                disabled={isDownloading}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors shadow-xs cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>
                  {downloadSuccessType === 'pdf' 
                    ? 'Downloaded PDF!' 
                    : 'Download PDF Version (.pdf)'}
                </span>
              </button>

              <a
                href="/assets/Vishwa_J_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold border border-slate-200/80 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
                <span>Open PDF in New Tab</span>
              </a>
            </div>
          </div>

          {/* Interactive Document Preview Section */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                <Eye className="w-3.5 h-3.5 text-brand-600" />
                Resume Preview
              </span>

              {/* Page Toggle Pills */}
              <div className="inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200">
                <button
                  type="button"
                  onClick={() => setActivePage(1)}
                  className={`px-3 py-1 text-[11px] font-mono font-semibold rounded-md transition-all ${
                    activePage === 1
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Page 1
                </button>
                <button
                  type="button"
                  onClick={() => setActivePage(2)}
                  className={`px-3 py-1 text-[11px] font-mono font-semibold rounded-md transition-all ${
                    activePage === 2
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Page 2
                </button>
              </div>
            </div>

            {/* Preview Frame */}
            <div className="relative rounded-2xl border border-slate-200 bg-slate-100 overflow-hidden shadow-inner flex flex-col items-center p-2 sm:p-4">
              <img
                src={`/assets/resume-page-${activePage}.png`}
                alt={`Vishwa J Resume Page ${activePage}`}
                className="w-full max-w-lg rounded-lg shadow-md border border-slate-200/80 object-contain bg-white"
              />

              <div className="mt-3 flex items-center justify-between w-full max-w-lg px-2 text-xs text-slate-500 font-mono">
                <button
                  onClick={() => setActivePage((prev) => (prev === 2 ? 1 : 2))}
                  className="hover:text-slate-900 transition-colors flex items-center gap-1"
                >
                  {activePage === 1 ? (
                    <>Next Page <ChevronRight className="w-3.5 h-3.5" /></>
                  ) : (
                    <><ChevronLeft className="w-3.5 h-3.5" /> Previous Page</>
                  )}
                </button>
                <span>Viewing Page {activePage} of 2</span>
              </div>
            </div>
          </div>

          {/* Success Status Notice */}
          <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-900">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              <strong>Word resume active:</strong> Clicking download serves your uploaded Word document <code className="font-mono bg-white/80 px-1 py-0.5 rounded border border-emerald-300">VISHWA J.docx</code> directly, with an instant PDF version also available.
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
