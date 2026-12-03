import { Link } from 'react-router-dom';
import {
  ArrowUp,
  BookOpen,
  Facebook,
  Instagram,
  Mail,
  MessageCircle,
  Send,
  Youtube,
} from 'lucide-react';
import {
  BRAND,
  CONTACT_INFO,
  FOOTER_COLUMNS,
  SOCIAL_LINKS,
} from '../../data/siteConfig.js';
import { Container } from '../ui/Container.jsx';

const SOCIAL_ICONS = {
  youtube: Youtube,
  telegram: Send,
  instagram: Instagram,
  facebook: Facebook,
};

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-indigoDeep-footer text-slate-300">
      <div
        className="h-[3px] w-full bg-gradient-to-r from-primary via-coral to-gold"
        aria-hidden="true"
      />
      <Container size="xl" className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Socials */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-grad2 border border-white/10">
                <BookOpen className="h-5 w-5 text-gold" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-extrabold text-white tracking-tight">
                {BRAND.name}
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {BRAND.shortTagline} 100% free web access across Bihar, SSC, Railway, Current Affairs, and BSEB Class 10 &amp; 12 mock tests.
            </p>
            <div className="space-y-1.5 text-xs text-slate-400 pt-1">
              <p className="flex items-center gap-2">
                <MessageCircle className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>
                  WhatsApp (24×7): {CONTACT_INFO.whatsappPrimary.display} /{' '}
                  {CONTACT_INFO.whatsappAlternate.display}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-primary-light shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.supportEmail}</span>
              </p>
            </div>
            <div className="flex items-center gap-2.5 pt-2">
              {SOCIAL_LINKS.map((item) => {
                const Icon = SOCIAL_ICONS[item.id] || Send;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-primary-light hover:bg-primary/20 transition-colors"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* 3 Valid Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="lg:col-span-2 sm:col-span-1">
              <h3 className="font-display text-sm font-bold text-white mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Direct Support Card */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Student Desk
            </h3>
            <div className="rounded-2xl bg-indigoDeep-900/90 border border-white/10 p-4 space-y-3">
              <p className="text-xs text-slate-300 leading-relaxed">
                Need help finding a mock test or reporting a question? Chat on WhatsApp 24×7 (avg. &lt; 2 min).
              </p>
              <a
                href={CONTACT_INFO.whatsappPrimary.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3 py-2 text-xs font-semibold text-white transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {BRAND.copyrightYear} {BRAND.name} &amp; {BRAND.companionAppName}. All rights reserved. Made in India.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:border-white/30 transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Top
          </button>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
