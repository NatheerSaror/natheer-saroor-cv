import { useEffect, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { Lang, ProjectItem } from '../types/cv';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
}

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    setSlideIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const slides =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.cover, caption: project.title }];

  const currentSlide = slides[slideIdx] ?? slides[0];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      style={{ backgroundColor: 'rgba(10, 22, 36, 0.72)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-lg)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div
          className="flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-6"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="min-w-0">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span className="font-mono-tech text-xs font-bold" style={{ color: 'var(--gold)' }}>
                {project.num}
              </span>
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--badge-ink)' }}
              >
                {project.typeBadge[lang]}
              </span>
              <span className="ltr-isolate font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
                {project.year}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="text-lg font-bold sm:text-xl"
              style={{ color: 'var(--ink)' }}
            >
              {project.title[lang]}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق التفاصيل' : 'Close case study'}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-colors"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--ink)',
              backgroundColor: 'var(--bg-subtle)',
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          {/* Gallery */}
          <div className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border)' }}>
            <div className="relative bg-slate-950/5">
              <img
                src={currentSlide.src}
                alt={currentSlide.caption[lang]}
                className="max-h-[400px] w-full object-contain"
                style={{ backgroundColor: 'var(--bg-subtle)' }}
              />
              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous image'}
                    onClick={() => setSlideIdx((i) => (i - 1 + slides.length) % slides.length)}
                    className="absolute start-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border shadow-sm"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink)',
                    }}
                  >
                    {lang === 'ar' ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next image'}
                    onClick={() => setSlideIdx((i) => (i + 1) % slides.length)}
                    className="absolute end-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border shadow-sm"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink)',
                    }}
                  >
                    {lang === 'ar' ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  </button>
                </>
              )}
            </div>
            <div
              className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2.5 text-xs"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
            >
              <span style={{ color: 'var(--ink-secondary)' }}>{currentSlide.caption[lang]}</span>
              {slides.length > 1 && (
                <div className="flex items-center gap-1.5">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`${idx + 1} / ${slides.length}`}
                      className="h-2 cursor-pointer rounded-full transition-all"
                      style={{
                        width: idx === slideIdx ? 20 : 8,
                        backgroundColor: idx === slideIdx ? 'var(--brand)' : 'var(--border-strong)',
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Metrics Row */}
          {project.metrics && project.metrics.length > 0 && (
            <div
              className={`mt-5 grid grid-cols-2 gap-3 ${
                project.metrics.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
              }`}
            >
              {project.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border px-4 py-3"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
                >
                  <div className="ltr-isolate font-mono-tech text-base font-bold" style={{ color: 'var(--ink)' }}>
                    {m.value}
                  </div>
                  <div className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                    {m.label[lang]}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Problem & Solution */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border)' }}>
              <h4 className="mb-1.5 text-xs font-bold tracking-wider uppercase" style={{ color: 'var(--gold)' }}>
                {lang === 'ar' ? 'التحدي / المشكلة' : 'Problem'}
              </h4>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {project.problem[lang]}
              </p>
            </div>
            <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border)' }}>
              <h4 className="mb-1.5 text-xs font-bold tracking-wider uppercase" style={{ color: 'var(--accent)' }}>
                {lang === 'ar' ? 'القرار الهندسي والحل' : 'Solution & Architecture'}
              </h4>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {project.solution[lang]}
              </p>
            </div>
          </div>

          {/* Highlights */}
          <div className="mt-6">
            <h4 className="mb-3 text-sm font-bold" style={{ color: 'var(--ink)' }}>
              {lang === 'ar' ? 'أبرز ما تم بناؤه والتحقق منه' : 'Key Deliverables & Verification'}
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} aria-hidden="true" />
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Impact */}
          <div
            className="mt-6 rounded-xl border p-4"
            style={{
              borderColor: 'var(--gold-border)',
              backgroundColor: 'var(--gold-soft)',
            }}
          >
            <h4 className="mb-1 text-xs font-bold uppercase" style={{ color: 'var(--gold)' }}>
              {lang === 'ar' ? 'الأثر والنتيجة' : 'Impact'}
            </h4>
            <p className="text-sm font-medium" style={{ color: 'var(--ink)' }}>
              {project.impact[lang]}
            </p>
          </div>

          {/* Stack */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="ltr-isolate font-mono-tech rounded-lg border px-2.5 py-1 text-xs font-medium"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--ink)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Footer CTA */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold"
              style={{
                backgroundColor: 'var(--brand)',
                color: 'var(--brand-contrast)',
              }}
            >
              <span>{lang === 'ar' ? 'ناقش مشروعاً مشابهاً' : 'Discuss a Similar Project'}</span>
            </a>

            <div className="flex flex-wrap items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{lang === 'ar' ? 'معاينة حية' : 'Live Demo'}</span>
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
