import { ArrowDownLeft, ArrowDownRight, Check, Copy, Download, Mail, Printer } from 'lucide-react';
import { useState } from 'react';
import type { Lang, ProfileData } from '../types/cv';

interface HeroProps {
  profile: ProfileData;
  lang: Lang;
}

export function Hero({ profile, lang }: HeroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const ArrowIcon = lang === 'ar' ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="top"
      className="editorial-grid relative border-b"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
        {/* Top Metadata Bar */}
        <div className="hero-enter mb-8 flex flex-wrap items-center justify-between gap-3">
          <span
            className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--ink-muted)',
            }}
          >
            <span>{lang === 'ar' ? `السيرة الذاتية — ${profile.year}` : `CURRICULUM VITAE — ${profile.year}`}</span>
          </span>

          <span
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold"
            style={{
              borderColor: 'var(--gold-border)',
              backgroundColor: 'var(--success-bg)',
              color: 'var(--success)',
            }}
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--success)' }} />
            <span>{profile.availability[lang]}</span>
          </span>
        </div>

        {/* Hero Split */}
        <div className="hero-enter grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Primary Identity */}
          <div className="lg:col-span-7">
            <h1
              className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[58px]"
              style={{ color: 'var(--ink)', lineHeight: 1.18 }}
            >
              {profile.name[lang]}
            </h1>

            <p
              className="mt-3 text-xs font-semibold tracking-wide sm:text-sm"
              style={{ color: 'var(--gold)' }}
            >
              <span className="ltr-isolate font-mono-tech inline-block max-w-full">
                {lang === 'ar'
                  ? 'NATHEER SAROOR · DEVELOPER & TECHNICAL PM'
                  : profile.roleLine.en}
              </span>
            </p>

            <p
              className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {profile.tagline[lang]}
            </p>

            {/* Primary CTAs */}
            <div className="no-print mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-sm transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--brand)',
                  color: 'var(--brand-contrast)',
                }}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'ar' ? 'تواصل لمشروع أو عمل' : 'Get in Touch'}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition-colors"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--ink)',
                }}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'ar' ? 'تحميل السيرة PDF' : 'Download PDF CV'}</span>
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'transparent',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'ar' ? 'طباعة' : 'Print'}</span>
              </button>
            </div>

            {/* Quick Copy Email */}
            {profile.email && (
              <div className="no-print mt-5 flex flex-wrap items-center gap-3 text-sm">
                <a
                  href={`mailto:${profile.email}`}
                  className="ltr-isolate font-mono-tech font-medium underline decoration-dotted underline-offset-4"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-semibold transition-colors"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg-elevated)',
                    color: copied ? 'var(--success)' : 'var(--ink-muted)',
                  }}
                  aria-label={lang === 'ar' ? 'نسخ البريد الإلكتروني' : 'Copy email address'}
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copied ? (lang === 'ar' ? 'تم النسخ' : 'Copied') : (lang === 'ar' ? 'نسخ' : 'Copy')}</span>
                </button>
              </div>
            )}

            {/* Print-only direct contact */}
            <p className="print-only mt-4 text-xs font-medium text-slate-700">
              {profile.email && (
                <>
                  <span className="ltr-isolate">{profile.email}</span> ·{' '}
                </>
              )}
              {profile.phoneDisplay && (
                <>
                  <span className="ltr-isolate">{profile.phoneDisplay}</span> ·{' '}
                </>
              )}
              {profile.location[lang]}
            </p>
          </div>

          {/* Fact Sheet Card */}
          <aside
            className="surface-card rounded-2xl p-5 sm:p-6 lg:col-span-5"
            aria-label={lang === 'ar' ? 'ملخص سريع' : 'Quick profile summary'}
          >
            <div
              className="mb-3 flex items-center justify-between border-b pb-3"
              style={{ borderColor: 'var(--border)' }}
            >
              <span className="text-xs font-bold tracking-wider uppercase" style={{ color: 'var(--gold)' }}>
                {lang === 'ar' ? 'بطاقة تعريف سريعة' : 'Profile Snapshot'}
              </span>
              <span className="font-mono-tech text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                v2.0
              </span>
            </div>

            <dl className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {profile.heroMeta.map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-3 gap-3 py-2.5 text-sm"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <dt className="font-medium" style={{ color: 'var(--ink-muted)' }}>
                    {row.label[lang]}
                  </dt>
                  <dd
                    className={`col-span-2 font-semibold ${row.ltr ? 'ltr-isolate' : ''}`}
                    style={{ color: 'var(--ink)' }}
                  >
                    {row.value[lang]}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        {/* Metrics Strip */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {profile.stats.map((stat, idx) => (
            <div key={idx} className="surface-card rounded-2xl px-4 py-4 sm:px-5 sm:py-5">
              <div
                className="ltr-isolate font-mono-tech text-2xl font-bold sm:text-3xl"
                style={{ color: 'var(--ink)' }}
              >
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                {stat.label[lang]}
              </div>
              {stat.hint && (
                <div className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {stat.hint[lang]}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
