import { useState } from 'react';
import { Menu, Moon, Sun, Sparkles, X } from 'lucide-react';
import type { Lang, ProfileData, Theme } from '../types/cv';

interface HeaderProps {
  profile: ProfileData;
  lang: Lang;
  theme: Theme;
  activeSection: string;
  onLangChange: (lang: Lang) => void;
  onThemeChange: (theme: Theme) => void;
}

const NAV_ITEMS = [
  { id: 'about', ar: 'نبذة', en: 'About' },
  { id: 'skills', ar: 'المهارات', en: 'Skills' },
  { id: 'work', ar: 'الأعمال', en: 'Portfolio' },
  { id: 'experience', ar: 'الخبرة', en: 'Experience' },
  { id: 'services', ar: 'الخدمات', en: 'Services' },
  { id: 'platforms', ar: 'المنصات', en: 'Platforms' },
  { id: 'contact', ar: 'تواصل', en: 'Contact' },
];

export function Header({
  profile,
  lang,
  theme,
  activeSection,
  onLangChange,
  onThemeChange,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const themes: Array<{ id: Theme; labelAr: string; labelEn: string; icon: typeof Sun }> = [
    { id: 'warm', labelAr: 'دافئ', labelEn: 'Warm', icon: Sparkles },
    { id: 'dark', labelAr: 'داكن', labelEn: 'Dark', icon: Moon },
    { id: 'slate', labelAr: 'أبيض', labelEn: 'Light', icon: Sun },
  ];

  return (
    <header
      className="no-print sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'var(--bg-header)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-3 no-underline"
          style={{ color: 'var(--ink)' }}
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-xl text-base font-bold tracking-tight"
            style={{
              backgroundColor: 'var(--brand)',
              color: 'var(--brand-contrast)',
              border: '1px solid var(--gold-border)',
            }}
          >
            {lang === 'ar' ? profile.monogram : 'NS'}
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold sm:text-[15px]">
              {profile.name[lang]}
            </span>
            <span
              className="hidden text-[11px] font-medium sm:block"
              style={{ color: 'var(--ink-muted)' }}
            >
              {profile.title[lang]}
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors"
                style={{
                  color: isActive ? 'var(--ink)' : 'var(--ink-muted)',
                  backgroundColor: isActive ? 'var(--gold-soft)' : 'transparent',
                }}
              >
                {item[lang]}
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Language Switch */}
          <div
            role="group"
            aria-label={lang === 'ar' ? 'تبديل اللغة' : 'Switch language'}
            className="flex items-center rounded-xl border p-0.5"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-elevated)' }}
          >
            {(['ar', 'en'] as Lang[]).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onLangChange(code)}
                  className="cursor-pointer rounded-lg px-2.5 py-1 text-xs font-bold transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--brand)' : 'transparent',
                    color: active ? 'var(--brand-contrast)' : 'var(--ink-muted)',
                  }}
                >
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>

          {/* Theme Switch */}
          <div
            role="group"
            aria-label={lang === 'ar' ? 'تبديل الثيم' : 'Switch theme'}
            className="hidden items-center rounded-xl border p-0.5 sm:flex"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-elevated)' }}
          >
            {themes.map((t) => {
              const Icon = t.icon;
              const active = theme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active}
                  aria-label={lang === 'ar' ? `ثيم ${t.labelAr}` : `${t.labelEn} theme`}
                  title={lang === 'ar' ? t.labelAr : t.labelEn}
                  onClick={() => onThemeChange(t.id)}
                  className="cursor-pointer rounded-lg p-1.5 transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--gold-soft)' : 'transparent',
                    color: active ? 'var(--gold)' : 'var(--ink-muted)',
                  }}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border lg:hidden"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--ink)',
            }}
            aria-label={menuOpen ? (lang === 'ar' ? 'إغلاق القائمة' : 'Close menu') : (lang === 'ar' ? 'فتح القائمة' : 'Open menu')}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className="border-t px-4 pb-4 pt-3 lg:hidden"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-elevated)' }}
        >
          <nav className="grid grid-cols-2 gap-1.5" aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-semibold"
                  style={{
                    color: isActive ? 'var(--ink)' : 'var(--ink-secondary)',
                    backgroundColor: isActive ? 'var(--gold-soft)' : 'var(--bg-subtle)',
                  }}
                >
                  {item[lang]}
                </a>
              );
            })}
          </nav>

          <div className="mt-3 flex items-center justify-between gap-2 border-t pt-3 sm:hidden" style={{ borderColor: 'var(--border)' }}>
            <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
              {lang === 'ar' ? 'المظهر:' : 'Theme:'}
            </span>
            <div className="flex gap-1.5">
              {themes.map((t) => {
                const Icon = t.icon;
                const active = theme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onThemeChange(t.id)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold"
                    style={{
                      borderColor: active ? 'var(--gold-border)' : 'var(--border)',
                      backgroundColor: active ? 'var(--gold-soft)' : 'transparent',
                      color: active ? 'var(--ink)' : 'var(--ink-muted)',
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? t.labelAr : t.labelEn}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
