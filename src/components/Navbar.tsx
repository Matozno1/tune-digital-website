import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { TuneLogo } from './TuneLogo';

const NAV_ITEMS = [
  { label: 'Home', target: '/' },
  { label: 'Services', target: '/#services' },
  { label: 'Work', target: '/#work' },
  { label: 'About', target: '/#about' },
  { label: 'Contact', target: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (target: string) => {
    setMobileOpen(false);
    if (target === '/') {
      if (location.pathname !== '/') {
        navigate('/');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (target === '/contact') {
      navigate('/contact');
      return;
    }

    const hashId = target.replace('/#', '');
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(hashId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      const el = document.getElementById(hashId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isActive = (target: string) => {
    if (target === '/contact') {
      return location.pathname === '/contact';
    }
    if (target === '/') {
      return location.pathname === '/' && !location.hash;
    }
    return location.pathname === '/' && location.hash === target.replace('/', '');
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#090909]/90 backdrop-blur-md border-b border-white/10'
          : 'bg-[#090909]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Tune Digital Home"
          className="shrink-0 focus-visible:rounded-sm"
        >
          <TuneLogo />
        </Link>

        {/* Zone 2: Single-line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.target);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.target)}
                className={`group relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#F5F5F5]' : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#F5F5F5] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#F5F5F5] px-4 py-2 text-xs font-semibold tracking-wide text-[#090909] transition-all duration-150 hover:bg-white active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#121212] text-[#F5F5F5] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-white/10 bg-[#090909] px-5 pb-6 pt-3 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.target)}
                  className="flex min-h-[44px] items-center justify-between border-b border-white/10 py-3 text-left text-base font-medium text-[#F5F5F5] transition-colors hover:text-[#D6C7B2] cursor-pointer"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#A0A0A0]" aria-hidden="true" />
                </button>
              ))}
            </nav>
            <div className="mt-5">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#F5F5F5] px-5 py-3 text-sm font-semibold text-[#090909] transition-colors hover:bg-white"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
