import { Link } from 'react-router-dom';
import {
  ArrowUp,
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
    <footer className="relative bg-[#041030] text-slate-300">
      <div
        className="h-[3px] w-full bg-gradient-to-r from-[#005CE6] via-[#00A6FF] to-[#FF6D00]"
        aria-hidden="true"
      />
      <Container size="xl" className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Socials */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-[#C4DAFA]">
                <img
                  src="/images/examnexa-logo.jpg"
                  alt="ExamNexa"
                  className="h-full w-full object-cover scale-[1.08]"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-extrabold text-white tracking-tight">
                  {BRAND.name}
                </span>
                <span className="text-[11px] font-semibold text-[#38B6FF]">
                  {BRAND.shortTagline}
                </span>
              </span>
            </Link>
            <p className="text-sm text-slate-300/80 leading-relaxed max-w-sm">
              {BRAND.footerDescription}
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
                <Mail className="h-3.5 w-3.5 text-[#38B6FF] shrink-0" aria-hidden="true" />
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
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-[#38B6FF] hover:bg-[#005CE6]/25 transition-colors"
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
            <div className="rounded-2xl bg-[#061844] border border-white/10 p-4 space-y-3">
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
            &copy; {BRAND.copyrightYear} {BRAND.name}. All rights reserved. {BRAND.shortTagline}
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
