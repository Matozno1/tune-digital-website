import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Check, Copy, Instagram, Mail, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/studioData';
import { TuneLogo } from './TuneLogo';

export function Footer() {
  const [copied, setCopied] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (hashId: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('hello@tunedigital.studio').catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="border-t border-white/10 bg-[#090909]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-block"
            >
              <TuneLogo />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A0A0A0]">
              Helping creators and online business owners selling physical products design,
              optimize, and grow clearer, higher-trust storefronts.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <a
                  href="mailto:hello@tunedigital.studio"
                  className="inline-flex items-center gap-2 text-sm text-[#F5F5F5] transition-colors hover:text-[#D6C7B2]"
                >
                  <Mail className="h-4 w-4 text-[#A0A0A0]" aria-hidden="true" />
                  <span>hello@tunedigital.studio</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 rounded border border-white/10 bg-[#121212] px-2 py-1 text-xs text-[#A0A0A0] transition-colors hover:border-white/25 hover:text-[#F5F5F5] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#D6C7B2]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href="https://www.instagram.com/tune.digital/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 text-sm text-[#A0A0A0] transition-colors hover:text-[#F5F5F5]"
              >
                <Instagram className="h-4 w-4 text-[#A0A0A0]" aria-hidden="true" />
                <span>@tune.digital</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 lg:col-start-6">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#F5F5F5]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A0A0A0]">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    if (location.pathname !== '/') navigate('/');
                    else window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="transition-colors hover:text-[#F5F5F5] cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('services')}
                  className="transition-colors hover:text-[#F5F5F5] cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('work')}
                  className="transition-colors hover:text-[#F5F5F5] cursor-pointer"
                >
                  Work
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('about')}
                  className="transition-colors hover:text-[#F5F5F5] cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#F5F5F5]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#F5F5F5]">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A0A0A0]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="transition-colors hover:text-[#F5F5F5]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A0A0A0] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Tune Digital. All rights reserved.</p>
          <p>Online Store Design · Store Optimization · SEO · Digital Marketing</p>
        </div>
      </div>
    </footer>
  );
}
