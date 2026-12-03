import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function CtaSection() {
  return (
    <section className="bg-[#121212] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#181818] px-6 py-14 sm:px-12 sm:py-20">
          {/* Subtle architectural accent glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-[0.08] blur-[90px]"
            style={{ background: 'radial-gradient(circle, #D6C7B2 0%, transparent 70%)' }}
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D6C7B2]">
                Start a Conversation
              </p>
              <h2
                className="mt-3 font-semibold tracking-[-0.025em] text-[#F5F5F5]"
                style={{ fontSize: 'clamp(1.85rem, 3.5vw, 3rem)', textWrap: 'balance' }}
              >
                Ready to Improve Your Online Store?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
                Whether you&apos;re a creator adding physical products on Stan Store, Beacons, or
                Gumroad, or an online brand refining your storefront, let&apos;s make your store
                clearer and easier to buy from.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#F5F5F5] px-7 py-3.5 text-sm font-semibold text-[#090909] transition-all duration-150 hover:bg-white active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <span>Let&apos;s Improve Your Store</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
