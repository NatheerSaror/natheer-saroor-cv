import { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Globe,
  GraduationCap,
} from 'lucide-react';
import profileRaw from './data/profile.json';
import projectsRaw from './data/projects.json';
import experienceRaw from './data/experience.json';
import skillsRaw from './data/skills.json';
import servicesRaw from './data/services.json';
import platformsRaw from './data/platforms.json';
import type {
  ExperienceData,
  Lang,
  PlatformItem,
  ProfileData,
  ProjectItem,
  ServiceItem,
  SkillsData,
  Theme,
} from './types/cv';
import { DynamicIcon } from './lib/icons';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import { ContactSection } from './components/ContactSection';

const profile = profileRaw as ProfileData;
const projects = projectsRaw as ProjectItem[];
const experienceData = experienceRaw as ExperienceData;
const skills = skillsRaw as SkillsData;
const services = servicesRaw as ServiceItem[];
const platforms = platformsRaw as PlatformItem[];

const SECTION_IDS = ['about', 'skills', 'work', 'experience', 'services', 'platforms', 'contact'];

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('ns-cv-lang');
      return saved === 'en' || saved === 'ar' ? saved : 'ar';
    } catch {
      return 'ar';
    }
  });

  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('ns-cv-theme');
      return saved === 'warm' || saved === 'dark' || saved === 'slate' ? saved : 'warm';
    } catch {
      return 'warm';
    }
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSection, setActiveSection] = useState<string>('about');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? `${profile.name.ar} — ${profile.title.ar} | ${profile.name.en}`
        : `${profile.name.en} — ${profile.title.en}`;
    try {
      localStorage.setItem('ns-cv-lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        theme === 'dark' ? '#0A1624' : theme === 'slate' ? '#FFFFFF' : '#F7F5F0'
      );
    }
    try {
      localStorage.setItem('ns-cv-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const ExtIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}>
      <a href="#main-content" className="skip-link">
        {lang === 'ar' ? 'تجاوز إلى المحتوى' : 'Skip to content'}
      </a>

      <Header
        profile={profile}
        lang={lang}
        theme={theme}
        activeSection={activeSection}
        onLangChange={setLang}
        onThemeChange={setTheme}
      />

      <main id="main-content">
        <Hero profile={profile} lang={lang} />

        {/* 01 — ABOUT */}
        <section
          id="about"
          className="border-b py-14 sm:py-20"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <span className="font-mono-tech text-xs font-bold tracking-wider" style={{ color: 'var(--gold)' }}>
                01
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl" style={{ color: 'var(--ink)' }}>
                {lang === 'ar' ? 'نبذة ومجال التركيز' : 'About & Focus'}
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-4 text-base leading-relaxed lg:col-span-7" style={{ color: 'var(--ink-secondary)' }}>
                {profile.about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p[lang]}</p>
                ))}
              </div>

              <div className="surface-card rounded-2xl p-5 sm:p-6 lg:col-span-5">
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--gold)' }}>
                  {lang === 'ar' ? 'محاور التركيز الرئيسية' : 'Core Focus Areas'}
                </h3>
                <ul className="space-y-3">
                  {profile.about.focusAreas.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm font-medium" style={{ color: 'var(--ink)' }}>
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} aria-hidden="true" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 02 — SKILLS */}
        <section
          id="skills"
          className="border-b py-14 sm:py-20"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <span className="font-mono-tech text-xs font-bold tracking-wider" style={{ color: 'var(--gold)' }}>
                02
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl" style={{ color: 'var(--ink)' }}>
                {lang === 'ar' ? 'المهارات التقنية الأساسية' : 'Core Technical Skills'}
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: 'var(--ink-muted)' }}>
                {lang === 'ar'
                  ? 'ستة محاور مترابطة تغطي دورة حياة المنتج بالكامل — من أول مخطط متطلبات حتى آخر اختبار قبل التسليم.'
                  : 'Six connected pillars covering the full product lifecycle — from requirements through automated QA and handover.'}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {skills.pillars.map((pillar) => (
                <article key={pillar.id} className="surface-card flex flex-col rounded-2xl p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}
                    >
                      <DynamicIcon name={pillar.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-mono-tech text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>
                      {pillar.num}
                    </span>
                  </div>

                  <h3 className="text-base font-bold" style={{ color: 'var(--ink)' }}>
                    {pillar.title[lang]}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    {pillar.summary[lang]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                    {pillar.items.map((item) => (
                      <span
                        key={item}
                        className="ltr-isolate font-mono-tech rounded-md px-2 py-0.5 text-[11px] font-medium"
                        style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--badge-ink)' }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {/* Extra foundations strip */}
            <div className="surface-card mt-6 grid gap-5 rounded-2xl p-5 sm:p-6 md:grid-cols-2">
              <div>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--gold)' }}>
                  {lang === 'ar' ? 'اطّلاع على علم البيانات وتعلّم الآلة' : 'Data Science & ML Exposure'}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.dataScienceExposure.map((lib) => (
                    <span
                      key={lib}
                      className="ltr-isolate font-mono-tech rounded-lg border px-2.5 py-1 text-xs font-semibold"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--ink)',
                      }}
                    >
                      {lib}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--gold)' }}>
                  {lang === 'ar' ? 'اللغات' : 'Languages'}
                </h3>
                <ul className="space-y-1.5 text-sm">
                  {skills.languagesList.map((l, idx) => (
                    <li key={idx} className="flex flex-wrap items-baseline gap-2">
                      <span className="font-bold" style={{ color: 'var(--ink)' }}>
                        {l.name[lang]}:
                      </span>
                      <span style={{ color: 'var(--ink-muted)' }}>{l.level[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 03 — PORTFOLIO */}
        <PortfolioSection
          projects={projects}
          lang={lang}
          onSelectProject={setSelectedProject}
        />

        {/* 04 — EXPERIENCE & EDUCATION */}
        <section
          id="experience"
          className="border-b py-14 sm:py-20"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <span className="font-mono-tech text-xs font-bold tracking-wider" style={{ color: 'var(--gold)' }}>
                04
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl" style={{ color: 'var(--ink)' }}>
                {lang === 'ar' ? 'الخبرة العملية والتعليم' : 'Experience & Education'}
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              {/* Timeline */}
              <div className="space-y-4 lg:col-span-7">
                {experienceData.experience.map((exp) => (
                  <article key={exp.id} className="surface-card rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-start gap-3">
                        <span
                          className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                          style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--accent)' }}
                        >
                          <Briefcase className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-base font-bold" style={{ color: 'var(--ink)' }}>
                            {exp.role[lang]}
                          </h3>
                          <p className="text-sm font-medium" style={{ color: 'var(--ink-muted)' }}>
                            {exp.org[lang]}
                          </p>
                        </div>
                      </div>
                      <span
                        className="font-mono-tech rounded-full border px-3 py-1 text-xs font-semibold"
                        style={{
                          borderColor: 'var(--gold-border)',
                          backgroundColor: 'var(--gold-soft)',
                          color: 'var(--gold)',
                        }}
                      >
                        {exp.period[lang]}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {exp.highlights.map((h, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: 'var(--gold)' }}
                            aria-hidden="true"
                          />
                          <span>{h[lang]}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="ltr-isolate font-mono-tech rounded-md px-2 py-0.5 text-[11px] font-medium"
                          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              {/* Education & Certs */}
              <div className="space-y-4 lg:col-span-5">
                {experienceData.education.map((edu, idx) => (
                  <article key={idx} className="surface-card rounded-2xl p-5 sm:p-6">
                    <div className="mb-3 flex items-center gap-3">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                        style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}
                      >
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--gold)' }}>
                          {lang === 'ar' ? 'التعليم الأكاديمي' : 'Education'}
                        </p>
                        <h3 className="text-base font-bold" style={{ color: 'var(--ink)' }}>
                          {edu.degree[lang]}
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                      {edu.institution[lang]}
                    </p>
                    <p
                      className="mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold"
                      style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--badge-ink)' }}
                    >
                      {edu.status[lang]}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                      {edu.details[lang]}
                    </p>
                  </article>
                ))}

                {experienceData.certifications.length > 0 && (
                  <article className="surface-card rounded-2xl p-5 sm:p-6">
                    <div className="mb-3 flex items-center gap-2.5">
                      <Award className="h-5 w-5" style={{ color: 'var(--success)' }} aria-hidden="true" />
                      <h3 className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                        {lang === 'ar' ? 'شهادات وتقييمات موثّقة' : 'Verified Assessments'}
                      </h3>
                    </div>
                    <ul className="space-y-3">
                      {experienceData.certifications.map((cert, idx) => (
                        <li
                          key={idx}
                          className="rounded-xl border p-3"
                          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
                        >
                          <p className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                            {cert.title[lang]}
                          </p>
                          <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                            {cert.issuer[lang]} · <span className="font-mono-tech">{cert.year}</span>
                          </p>
                        </li>
                      ))}
                    </ul>
                  </article>
                )}

                {/* Tech Stack Tag Summary */}
                <div className="surface-card rounded-2xl p-5">
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--gold)' }}>
                    {lang === 'ar' ? 'ملخص التقنيات اليومية' : 'Daily Toolkit'}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.coreTags.map((tag) => (
                      <span
                        key={tag}
                        className="ltr-isolate font-mono-tech rounded-lg border px-2.5 py-1 text-[11px] font-semibold"
                        style={{
                          borderColor: 'var(--border)',
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--ink)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 — SERVICES & PROCESS */}
        <section
          id="services"
          className="border-b py-14 sm:py-20"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <span className="font-mono-tech text-xs font-bold tracking-wider" style={{ color: 'var(--gold)' }}>
                05
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl" style={{ color: 'var(--ink)' }}>
                {lang === 'ar' ? 'الخدمات وكيف أعمل' : 'Services & Delivery Process'}
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: 'var(--ink-muted)' }}>
                {lang === 'ar'
                  ? 'ستة مسارات عمل محددة المخرجات — من تأسيس الأنظمة الكاملة إلى التدقيق قبل الإطلاق وتصميم Figma.'
                  : 'Six clear, outcome-driven service tracks — from full MVP builds to pre-launch audits and Figma handoffs.'}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map((srv) => (
                <article key={srv.id} className="surface-card flex flex-col rounded-2xl p-5 sm:p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--accent)' }}
                    >
                      <DynamicIcon name={srv.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-mono-tech text-xs font-bold" style={{ color: 'var(--gold)' }}>
                      {srv.num}
                    </span>
                  </div>

                  <h3 className="text-base font-bold" style={{ color: 'var(--ink)' }}>
                    {srv.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    {srv.description[lang]}
                  </p>

                  <ul className="mt-4 flex-1 space-y-1.5 border-t pt-4 text-xs" style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}>
                    {srv.deliverables.map((d, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span style={{ color: 'var(--gold)' }} aria-hidden="true">—</span>
                        <span>{d[lang]}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-3 text-[11px] font-bold" style={{ color: 'var(--success)' }}>
                    {srv.typicalScope[lang]}
                  </p>
                </article>
              ))}
            </div>

            {/* Capabilities Duo */}
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {profile.capabilities.map((cap, idx) => (
                <div
                  key={idx}
                  className="surface-card rounded-2xl p-6"
                  style={{ borderInlineStartWidth: '4px', borderInlineStartColor: idx === 0 ? 'var(--brand)' : 'var(--gold)' }}
                >
                  <h3 className="text-base font-bold" style={{ color: 'var(--ink)' }}>
                    {cap.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-sm" style={{ color: 'var(--ink-muted)' }}>
                    {cap.description[lang]}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {cap.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                        <span>{b[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* 4-Step Process */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {profile.processSteps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl border p-5"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
                >
                  <span className="font-mono-tech text-xl font-bold" style={{ color: 'var(--gold)' }}>
                    {step.step}
                  </span>
                  <h3 className="mt-2 text-sm font-bold" style={{ color: 'var(--ink)' }}>
                    {step.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    {step.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06 — PLATFORMS HUB */}
        <section
          id="platforms"
          className="border-b py-14 sm:py-20"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-mono-tech text-xs font-bold tracking-wider" style={{ color: 'var(--gold)' }}>
                  06
                </span>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl" style={{ color: 'var(--ink)' }}>
                  {lang === 'ar' ? 'الحضور المهني ومنصات العمل الحر' : 'Verified Profiles & Platforms'}
                </h2>
                <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: 'var(--ink-muted)' }}>
                  {lang === 'ar'
                    ? 'حسابات موثّقة ونشطة عبر أبرز المنصات العربية والعالمية لمرونة التعاقد وحفظ الحقوق.'
                    : 'Active accounts across leading Arabic and global platforms for trusted milestone-based collaboration.'}
                </p>
              </div>
              <span
                className="inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-elevated)', color: 'var(--ink-muted)' }}
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{platforms.length} {lang === 'ar' ? 'منصات' : 'Platforms'}</span>
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {platforms.map((pl) => {
                const hasUrl = Boolean(pl.url && pl.url.trim().length > 0);
                const statusBg =
                  pl.status === 'active'
                    ? 'var(--success-bg)'
                    : pl.status === 'building'
                      ? 'var(--gold-soft)'
                      : 'var(--badge-bg)';
                const statusColor =
                  pl.status === 'active'
                    ? 'var(--success)'
                    : pl.status === 'building'
                      ? 'var(--gold)'
                      : 'var(--ink-muted)';

                const content = (
                  <>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-3 w-3 shrink-0 rounded-full"
                          style={{ backgroundColor: pl.accent }}
                          aria-hidden="true"
                        />
                        <h3 className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                          {lang === 'ar' ? `${pl.nameAr} (${pl.name})` : pl.name}
                        </h3>
                      </div>
                      {hasUrl && (
                        <ExternalLink className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
                      )}
                    </div>

                    <span
                      className="mt-2.5 inline-block w-fit rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                      style={{ backgroundColor: statusBg, color: statusColor }}
                    >
                      {pl.badge[lang]}
                    </span>

                    <p className="mt-2.5 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                      {pl.summary[lang]}
                    </p>

                    {hasUrl && (
                      <span
                        className="mt-3 inline-flex items-center gap-1 text-xs font-bold"
                        style={{ color: 'var(--accent)' }}
                      >
                        <span>{lang === 'ar' ? 'زيارة الحساب' : 'Visit Profile'}</span>
                        <ExtIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </>
                );

                return hasUrl ? (
                  <a
                    key={pl.id}
                    href={pl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card surface-card-interactive flex flex-col rounded-2xl p-5 no-underline"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={pl.id} className="surface-card flex flex-col rounded-2xl p-5">
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 07 — CONTACT */}
        <ContactSection profile={profile} lang={lang} />
      </main>

      <footer
        className="border-t py-6"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-xs sm:px-6 lg:px-8" style={{ color: 'var(--ink-muted)' }}>
          <span>
            © {profile.year} {profile.name[lang]} —{' '}
            {lang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </span>

          <a
            href="#top"
            className="no-print inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-semibold"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--ink)',
            }}
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'العودة للأعلى' : 'Back to top'}</span>
          </a>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
