import { useState } from 'react';
import { Check, Copy, Download, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import type { Lang, ProfileData } from '../types/cv';

interface ContactSectionProps {
  profile: ProfileData;
  lang: Lang;
}

export function ContactSection({ profile, lang }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const copyValue = async (field: 'email' | 'phone', val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const buildText = () => {
    if (lang === 'ar') {
      return `مرحباً نذير،\nاسمي: ${name || '—'}\nالموضوع: ${topic || 'مشروع جديد'}\n\nالتفاصيل:\n${message || 'أرغب في مناقشة مشروع أو فرصة تعاون.'}`;
    }
    return `Hi Natheer,\nName: ${name || '—'}\nTopic: ${topic || 'New Project'}\n\nDetails:\n${message || 'I would like to discuss a project or remote opportunity.'}`;
  };

  const sendViaWhatsApp = () => {
    const url = `${profile.whatsappUrl}?text=${encodeURIComponent(buildText())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const sendViaEmail = () => {
    const subject = encodeURIComponent(
      topic || (lang === 'ar' ? 'تواصل بخصوص مشروع / فرصة عمل' : 'Project / Remote Opportunity Inquiry')
    );
    const body = encodeURIComponent(buildText());
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="font-mono-tech text-xs font-bold tracking-wider" style={{ color: 'var(--gold)' }}>
            07
          </span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl" style={{ color: 'var(--ink)' }}>
            {lang === 'ar' ? 'لنبدأ الحديث' : "Let's Build Something Solid"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: 'var(--ink-muted)' }}>
            {lang === 'ar'
              ? 'أخبرني بالمنتج الذي تبنيه أو التحدي التقني الذي تواجهه — أعود لك بخطة واضحة للمراحل والتسليم.'
              : 'Tell me what you are building or auditing — I will reply with a clear milestone plan and realistic timeline.'}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            {profile.email && (
              <div className="surface-card rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}
                    >
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                        {lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                      </p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="ltr-isolate font-mono-tech mt-0.5 block break-all text-sm font-bold"
                        style={{ color: 'var(--ink)' }}
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue('email', profile.email)}
                    aria-label={lang === 'ar' ? 'نسخ البريد' : 'Copy email'}
                    className="no-print cursor-pointer rounded-lg border p-2"
                    style={{ borderColor: 'var(--border)', color: copiedField === 'email' ? 'var(--success)' : 'var(--ink-muted)' }}
                  >
                    {copiedField === 'email' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            )}

            {profile.phone && (
              <div className="surface-card rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={{ backgroundColor: 'var(--success-bg)', color: 'var(--success)' }}
                    >
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                        {lang === 'ar' ? 'الجوال / واتساب' : 'Phone / WhatsApp'}
                      </p>
                      <a
                        href={`tel:${profile.phone}`}
                        className="ltr-isolate font-mono-tech mt-0.5 block text-sm font-bold"
                        style={{ color: 'var(--ink)' }}
                      >
                        {profile.phoneDisplay}
                      </a>
                      {profile.whatsappUrl && (
                        <a
                          href={profile.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="no-print mt-1.5 inline-flex items-center gap-1 text-xs font-bold"
                          style={{ color: 'var(--success)' }}
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{lang === 'ar' ? 'مراسلة عبر واتساب' : 'Open WhatsApp'}</span>
                        </a>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue('phone', profile.phoneDisplay)}
                    aria-label={lang === 'ar' ? 'نسخ رقم الهاتف' : 'Copy phone'}
                    className="no-print cursor-pointer rounded-lg border p-2"
                    style={{ borderColor: 'var(--border)', color: copiedField === 'phone' ? 'var(--success)' : 'var(--ink-muted)' }}
                  >
                    {copiedField === 'phone' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            )}

            <div className="surface-card rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--accent)' }}
                >
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    {lang === 'ar' ? 'الموقع ونطاق العمل' : 'Location & Scope'}
                  </p>
                  <p className="mt-0.5 text-sm font-bold" style={{ color: 'var(--ink)' }}>
                    {profile.location[lang]}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    {profile.engagementScope[lang]}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={profile.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="no-print inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--ink)',
              }}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'ar' ? 'تحميل السيرة الذاتية الرسمية PDF' : 'Download Official Resume PDF'}</span>
            </a>
          </div>

          {/* Zero-Backend Inquiry Builder (shown only when direct channels are configured) */}
          <div className="no-print surface-card rounded-2xl p-6 lg:col-span-7">
            {profile.whatsappUrl || profile.email ? (
              <>
                <h3 className="text-base font-bold" style={{ color: 'var(--ink)' }}>
                  {lang === 'ar' ? 'إرسال ملخص سريع للمشروع' : 'Quick Project Brief'}
                </h3>
                <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {lang === 'ar'
                    ? 'يجهّز رسالتك مباشرة للفتح في واتساب أو تطبيق البريد دون تخزين أي بيانات على خادم.'
                    : 'Formats your message directly for WhatsApp or Email — zero backend storage.'}
                </p>

                <form
                  className="mt-5 space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (profile.whatsappUrl) sendViaWhatsApp();
                    else if (profile.email) sendViaEmail();
                  }}
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inq-name" className="mb-1.5 block text-xs font-bold" style={{ color: 'var(--ink-secondary)' }}>
                        {lang === 'ar' ? 'الاسم أو الشركة' : 'Name / Company'}
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lang === 'ar' ? 'مثال: أحمد — شركة تقنية' : 'e.g. Alex — Studio'}
                        className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                        style={{
                          backgroundColor: 'var(--bg)',
                          borderColor: 'var(--border)',
                          color: 'var(--ink)',
                        }}
                      />
                    </div>
                    <div>
                      <label htmlFor="inq-topic" className="mb-1.5 block text-xs font-bold" style={{ color: 'var(--ink-secondary)' }}>
                        {lang === 'ar' ? 'نوع الطلب' : 'Project Type'}
                      </label>
                      <input
                        id="inq-topic"
                        type="text"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder={lang === 'ar' ? 'نظام متكامل / تطبيق / تدقيق QA' : 'Full-Stack / App / QA Audit'}
                        className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                        style={{
                          backgroundColor: 'var(--bg)',
                          borderColor: 'var(--border)',
                          color: 'var(--ink)',
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inq-msg" className="mb-1.5 block text-xs font-bold" style={{ color: 'var(--ink-secondary)' }}>
                      {lang === 'ar' ? 'نبذة عن المطلوب' : 'Brief Details'}
                    </label>
                    <textarea
                      id="inq-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        lang === 'ar'
                          ? 'الفكرة باختصار، المنصات المطلوبة (جوال / ويب / لوحة إدارة)، أو رابط الموقع المراد فحصه...'
                          : 'Short scope, platforms needed (mobile / web / admin panel), or site URL to audit...'
                      }
                      className="w-full resize-none rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                      style={{
                        backgroundColor: 'var(--bg)',
                        borderColor: 'var(--border)',
                        color: 'var(--ink)',
                      }}
                    />
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    {profile.whatsappUrl && (
                      <button
                        type="submit"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
                        style={{
                          backgroundColor: 'var(--brand)',
                          color: 'var(--brand-contrast)',
                        }}
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>{lang === 'ar' ? 'إرسال عبر واتساب' : 'Send via WhatsApp'}</span>
                      </button>
                    )}
                    {profile.email && (
                      <button
                        type="button"
                        onClick={sendViaEmail}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-bold"
                        style={{
                          borderColor: 'var(--border-strong)',
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--ink)',
                        }}
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>{lang === 'ar' ? 'إرسال بالبريد' : 'Send via Email'}</span>
                      </button>
                    )}
                  </div>
                </form>
              </>
            ) : (
              <div className="flex h-full flex-col justify-center py-6">
                <h3 className="text-base font-bold" style={{ color: 'var(--ink)' }}>
                  {lang === 'ar' ? 'التواصل عبر المنصات المعتمدة' : 'Connect via Verified Platforms'}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {lang === 'ar'
                    ? 'حفاظاً على الخصوصية وتنظيم التعاقد، أُفضّل التواصل حالياً عبر حساباتي الموثّقة في قسم المنصات أعلاه (مثل مستقل ونفذلي وأُريد وFreelancer وLinkedIn).'
                    : 'For privacy and structured contracting, please reach out through my verified profiles listed in the Platforms section above.'}
                </p>
                <a
                  href="#platforms"
                  className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
                  style={{
                    backgroundColor: 'var(--brand)',
                    color: 'var(--brand-contrast)',
                  }}
                >
                  <span>{lang === 'ar' ? 'استعراض المنصات المعتمدة' : 'View Verified Platforms'}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
