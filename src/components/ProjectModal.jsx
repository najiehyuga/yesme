import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, ListChecks } from 'lucide-react';
import { playCyberSound } from '../utils/sound';

export default function ProjectModal({ project, isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        playCyberSound('click');
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return createPortal(
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        {/* Backdrop Blur Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            playCyberSound('click');
            onClose();
          }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Window: bottom-sheet on mobile, centered card on sm+ */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-3xl rounded-t-3xl sm:rounded-3xl border border-[#2c67ed] bg-[#090d1c] shadow-[0_0_45px_rgba(44,103,237,0.45)] z-10 max-h-[92dvh] overflow-y-auto overscroll-contain"
        >
          {/* Sticky Top Cyber HUD Bar for effortless mobile close */}
          <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-8 py-3.5 sm:py-4 bg-[#090d1c]/95 border-b border-slate-800">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00ff66] animate-pulse shrink-0" />
              <span className="font-mono text-[11px] sm:text-xs text-[#00f0ff] uppercase tracking-wider truncate">
                RINCIAN_PROJEK // {project.category}
              </span>
            </div>

            <button
              onClick={() => {
                playCyberSound('click');
                onClose();
              }}
              aria-label="Tutup Detail Proyek"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-slate-700 hover:border-[#ff007f] text-slate-300 hover:text-[#ff007f] bg-slate-900/80 transition-colors shrink-0 active:scale-95"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-5 sm:p-8 space-y-6">
            {/* Project Image Banner */}
            <div className="relative rounded-2xl overflow-hidden border border-[#2c67ed]/40 h-44 sm:h-72 bg-slate-900">
              <img
                src={project.image}
                alt={project.title}
                decoding="async"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'%3E%3Crect width='100%25' height='100%25' fill='%23090e1f'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%232c67ed' font-family='monospace' font-size='18'%3E[IMAGE PREVIEW]%3C/text%3E%3C/svg%3E";
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090d1c] via-transparent to-transparent" />
              <div className="scanline" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#070b18]/90 text-[#00f0ff] border border-[#00f0ff]/50">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Title & Description */}
            <div className="space-y-2.5">
              <h3 id="modal-project-title" className="font-heading text-xl sm:text-3xl font-bold text-white leading-snug">
                {project.title}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
                {project.description}
              </p>
            </div>

            {/* Key Features */}
            {project.features && (
              <div className="pt-5 border-t border-slate-800 space-y-3">
                <h4 className="font-heading text-xs sm:text-sm font-bold text-[#00f0ff] flex items-center gap-2">
                  <ListChecks className="w-4 h-4 text-[#00f0ff] shrink-0" />
                  FITUR UTAMA & ARSITEKTUR:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-[#0e1424] border border-slate-800/80 text-xs sm:text-sm text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#00ff66] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stacks */}
            <div className="pt-5 border-t border-slate-800">
              <h4 className="font-mono text-xs text-slate-400 mb-3 uppercase tracking-wider">
                TEKNOLOGI YANG DIGUNAKAN:
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg text-xs font-mono text-[#00f0ff] bg-[#00f0ff]/10 border border-[#00f0ff]/30"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Action Buttons */}
            <div className="pt-5 border-t border-slate-800 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-end items-stretch sm:items-center pb-2">
              {(!project.githubUrl || !project.githubUrl.trim()) &&
                (!project.demoUrl || !project.demoUrl.trim()) && (
                  <span className="px-3.5 py-2 rounded-full text-xs font-mono text-slate-400 bg-slate-900 border border-slate-800 flex items-center justify-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse" />
                    <span>LINK DEMO / REPO SEGERA DIPUBLIKASIKAN</span>
                  </span>
                )}

              {project.githubUrl && project.githubUrl.trim() !== '' && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => playCyberSound('hover')}
                  className="min-h-[46px] px-5 py-2.5 rounded-xl font-heading text-xs font-bold text-slate-200 hover:text-white border border-slate-700 hover:border-[#00f0ff] bg-slate-900/80 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                >
                  <Github className="w-4 h-4" />
                  <span>SOURCE CODE</span>
                </a>
              )}

              {project.demoUrl && project.demoUrl.trim() !== '' && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => playCyberSound('hover')}
                  className="min-h-[46px] px-6 py-2.5 rounded-xl font-heading text-xs font-bold text-white bg-gradient-to-r from-[#2c67ed] to-[#00f0ff] shadow-glow-blue hover:shadow-[0_0_30px_rgba(44,103,237,0.7)] flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                >
                  <span>BUKA LIVE DEMO</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
}
