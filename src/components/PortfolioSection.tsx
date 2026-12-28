import { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Images } from 'lucide-react';
import type { Lang, ProjectCategory, ProjectItem } from '../types/cv';

interface PortfolioSectionProps {
  projects: ProjectItem[];
  lang: Lang;
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: Array<{ id: ProjectCategory; ar: string; en: string }> = [
  { id: 'all', ar: 'الكل', en: 'All' },
  { id: 'fullstack', ar: 'أنظمة متكاملة', en: 'Full-Stack' },
  { id: 'mobile', ar: 'تطبيقات الجوال', en: 'Mobile' },
  { id: 'backend', ar: 'باك-إند وAPI', en: 'Backend & API' },
  { id: 'audit', ar: 'تدقيق QA وسيو', en: 'QA & SEO Audits' },
  { id: 'design', ar: 'UI/UX والهوية', en: 'UI/UX & Brand' },
];

export function PortfolioSection({ projects, lang, onSelectProject }: PortfolioSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const filtered =
    category === 'all' ? projects : projects.filter((p) => p.category === category);

  const OpenIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="work"
      className="border-b py-14 sm:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-5">
          <div>
            <span className="font-mono-tech text-xs font-bold tracking-wider" style={{ color: 'var(--gold)' }}>
              03
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl" style={{ color: 'var(--ink)' }}>
              {lang === 'ar' ? 'أعمال مختارة ونماذج موثّقة' : 'Selected Work & Case Studies'}
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: 'var(--ink-muted)' }}>
              {lang === 'ar'
                ? 'مشاريع حقيقية وأطر تدقيق وتصميم من المتطلبات إلى التسليم — اضغط على أي عمل لعرض دراسة الحالة واللوحات الكاملة.'
                : 'Real builds, audit frameworks, and design systems from requirements to delivery — select any card to open its full case study and gallery.'}
            </p>
          </div>

          {/* Filter Pills — Single clean row on desktop */}
          <div
            className="no-print flex flex-wrap gap-2"
            role="tablist"
            aria-label={lang === 'ar' ? 'تصفية الأعمال' : 'Filter portfolio'}
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              const count =
                cat.id === 'all'
                  ? projects.length
                  : projects.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--brand)' : 'var(--bg-elevated)',
                    borderColor: active ? 'var(--brand)' : 'var(--border)',
                    color: active ? 'var(--brand-contrast)' : 'var(--ink-secondary)',
                  }}
                >
                  <span>{cat[lang]}</span>
                  <span className="font-mono-tech text-[10px] opacity-80">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => {
            const galleryCount = project.gallery?.length ?? 0;
            return (
              <article
                key={project.id}
                className="surface-card surface-card-interactive flex flex-col overflow-hidden rounded-2xl"
              >
                {/* Cover */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-b text-start"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
                  aria-label={
                    lang === 'ar'
                      ? `عرض تفاصيل ${project.title.ar}`
                      : `View details for ${project.title.en}`
                  }
                >
                  <img
                    src={project.cover}
                    alt={project.title[lang]}
                    loading={project.featured ? 'eager' : 'lazy'}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    className="absolute start-3 top-3 rounded-full border px-2.5 py-0.5 text-[11px] font-bold shadow-sm backdrop-blur-sm"
                    style={{
                      backgroundColor: 'rgba(15, 41, 66, 0.86)',
                      borderColor: 'rgba(255,255,255,0.2)',
                      color: '#F7F5F0',
                    }}
                  >
                    {project.typeBadge[lang]}
                  </span>
                  {galleryCount > 1 && (
                    <span
                      className="font-mono-tech absolute bottom-3 end-3 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold"
                      style={{ backgroundColor: 'rgba(15, 41, 66, 0.85)', color: '#F7F5F0' }}
                    >
                      <Images className="h-3 w-3" aria-hidden="true" />
                      {galleryCount}
                    </span>
                  )}
                </button>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono-tech font-bold" style={{ color: 'var(--gold)' }}>
                      {project.num}
                    </span>
                    <span className="ltr-isolate font-mono-tech" style={{ color: 'var(--ink-muted)' }}>
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-base font-bold leading-snug" style={{ color: 'var(--ink)' }}>
                    {project.title[lang]}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    {project.shortDesc[lang]}
                  </p>

                  {/* Tech Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="ltr-isolate font-mono-tech rounded-md px-2 py-0.5 text-[11px] font-medium"
                        style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--badge-ink)' }}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span
                        className="ltr-isolate font-mono-tech rounded-md px-2 py-0.5 text-[11px] font-medium"
                        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-muted)' }}
                      >
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Open CTA */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="no-print mt-4 inline-flex cursor-pointer items-center justify-between border-t pt-3 text-sm font-bold transition-colors"
                    style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}
                  >
                    <span>{lang === 'ar' ? 'عرض دراسة الحالة' : 'Open Case Study'}</span>
                    <OpenIcon className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
