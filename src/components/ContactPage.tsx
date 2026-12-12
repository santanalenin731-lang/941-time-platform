import React, { useState } from 'react';
import { Copy, Check, Send, Mail } from 'lucide-react';
import { useLanguage } from '../lib/i18n.tsx';
import { SITE_LEGAL_CONFIG } from '../config/siteLegal';
import { UI_SHELL_TRANSLATIONS } from '../data/uiShellTranslations';
import { TabType } from '../App';
import '../styles/blog.css';

interface ContactPageProps {
  onGoHome: () => void;
  onNavigate?: (tab: TabType) => void;
}

type TopicKey = '' | 'dst' | 'tech' | 'blog' | 'privacy' | 'other';

export const ContactPage: React.FC<ContactPageProps> = ({ onGoHome, onNavigate }) => {
  const { language } = useLanguage();
  const ui = (UI_SHELL_TRANSLATIONS[language] ?? UI_SHELL_TRANSLATIONS.en).contact;

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<TopicKey>('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const topicLabels: Record<Exclude<TopicKey, ''>, string> = {
    dst: ui.topicDst,
    tech: ui.topicTech,
    blog: ui.topicBlog,
    privacy: ui.topicPrivacy,
    other: ui.topicOther
  };

  const go = (tab: TabType) => {
    if (onNavigate) onNavigate(tab);
    else onGoHome();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_LEGAL_CONFIG.contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    const resolvedTopic = topic ? topicLabels[topic] : ui.defaultMailTopic;

    if (!SITE_LEGAL_CONFIG.web3formsAccessKey) {
      const mailtoSubject = encodeURIComponent(`[Time 941 · ${resolvedTopic}] ${subject}`);
      const mailtoBody = encodeURIComponent(
        `${ui.mailFieldName}: ${name}\n${ui.mailFieldEmail}: ${email}\n${ui.mailFieldTopic}: ${resolvedTopic}\n\n${message}`
      );
      window.location.href = `mailto:${SITE_LEGAL_CONFIG.contactEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setStatus({
        type: 'success',
        text: ui.mailtoStatus(SITE_LEGAL_CONFIG.contactEmail)
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: SITE_LEGAL_CONFIG.web3formsAccessKey,
          from_name: ui.web3formsFromName,
          name,
          email,
          topic: resolvedTopic,
          subject: `[Time 941] ${subject}`,
          message
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setStatus({
          type: 'success',
          text: ui.successStatus(SITE_LEGAL_CONFIG.contactEmail)
        });
        setName('');
        setEmail('');
        setTopic('');
        setSubject('');
        setMessage('');
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch {
      setStatus({
        type: 'error',
        text: ui.errorStatus(SITE_LEGAL_CONFIG.contactEmail)
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <article
      className="article-shell"
      style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}
    >
      <header className="blog-hero">
        <span className="blog-hero-eyebrow">
          <span className="live-dot" aria-hidden="true" />
          <span>Time 941</span>
        </span>
        <h1 className="blog-hero-title">{ui.heroTitle}</h1>
        <p className="blog-hero-subtitle">{ui.heroSubtitle}</p>
      </header>

      <div className="article-body">
        <section>
          <h2>{ui.section1Title}</h2>
          <div className="legal-cards-grid">
            <div className="legal-card">
              <span className="legal-card-label">{ui.officialEmailLabel}</span>
              <span className="legal-card-value mono" style={{ fontSize: '0.95rem' }}>
                {SITE_LEGAL_CONFIG.contactEmail}
              </span>
              <div style={{ marginTop: '0.4rem' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleCopyEmail}
                  style={{ fontSize: '0.78rem', padding: '0.32rem 0.65rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copied ? ui.copied : ui.copyEmail}</span>
                </button>
              </div>
            </div>

            <div className="legal-card">
              <span className="legal-card-label">{ui.editorialLeadLabel}</span>
              <span className="legal-card-value">
                {SITE_LEGAL_CONFIG.editorialLead[language] ?? SITE_LEGAL_CONFIG.editorialLead.en}
              </span>
              <span className="legal-card-desc">
                {SITE_LEGAL_CONFIG.location[language] ?? SITE_LEGAL_CONFIG.location.en}
              </span>
            </div>

            <div className="legal-card">
              <span className="legal-card-label">{ui.responseHoursLabel}</span>
              <span className="legal-card-value" style={{ fontSize: '0.95rem' }}>
                {SITE_LEGAL_CONFIG.responseTimeShort[language] ?? SITE_LEGAL_CONFIG.responseTimeShort.en}
              </span>
              <span className="legal-card-desc">
                {SITE_LEGAL_CONFIG.responseHours[language] ?? SITE_LEGAL_CONFIG.responseHours.en}
              </span>
            </div>
          </div>
        </section>

        <section>
          <h2>{ui.section2Title}</h2>
          <p>{ui.section2Intro(SITE_LEGAL_CONFIG.contactEmail)}</p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">{ui.nameLabel}</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  placeholder={ui.namePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">{ui.emailLabel}</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={ui.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-topic">{ui.topicLabel}</label>
                <select
                  id="contact-topic"
                  name="topic"
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value as TopicKey)}
                >
                  <option value="">{ui.topicSelectPlaceholder}</option>
                  <option value="dst">{ui.topicDst}</option>
                  <option value="tech">{ui.topicTech}</option>
                  <option value="blog">{ui.topicBlog}</option>
                  <option value="privacy">{ui.topicPrivacy}</option>
                  <option value="other">{ui.topicOther}</option>
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">{ui.subjectLabel}</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={4}
                  placeholder={ui.subjectPlaceholder}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">{ui.messageLabel}</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                minLength={15}
                placeholder={ui.messagePlaceholder}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {status && (
              <div className="contact-status" data-type={status.type} role="status">
                {status.text}
              </div>
            )}

            <div className="contact-submit-row">
              <button
                type="submit"
                className="btn-primary"
                disabled={submitting}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
              >
                <Send size={15} aria-hidden="true" />
                <span>{submitting ? ui.sending : ui.sendBtn}</span>
              </button>
              <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Mail size={13} aria-hidden="true" />
                {ui.deliveredTo(SITE_LEGAL_CONFIG.contactEmail)}
              </span>
            </div>

            <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', margin: 0, lineHeight: 1.5 }}>
              {ui.privacyConsent}
            </p>
          </form>
        </section>

        <section>
          <h2>{ui.section3Title}</h2>
          <p>{ui.section3Intro}</p>
          <p>
            <strong>{ui.step1Title}</strong> {ui.step1Desc}
          </p>
          <p>
            <strong>{ui.step2Title}</strong> {ui.step2Desc}
          </p>
          <p>
            <strong>{ui.step3Title}</strong> {ui.step3Desc}
          </p>
        </section>

        <div className="legal-cta-row">
          <button type="button" className="btn-secondary" onClick={() => go('privacy')}>
            {ui.ctaPrivacy}
          </button>
          <button type="button" className="btn-secondary" onClick={() => go('terms')}>
            {ui.ctaTerms}
          </button>
          <button type="button" className="btn-secondary" onClick={() => go('about')}>
            {ui.ctaAbout}
          </button>
        </div>
      </div>
    </article>
  );
};
