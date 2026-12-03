import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CREATOR_OUTCOMES, CREATOR_PLATFORMS } from '../data/studioData';

export function CreatorsSection() {
  return (
    <section
      id="creators"
      aria-labelledby="creators-heading"
      className="scroll-mt-16 border-b border-white/10 bg-[#090909] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A0A0A0]">
              Who We Help
            </p>
            <h2
              id="creators-heading"
              className="mt-3 font-semibold tracking-[-0.025em] text-[#F5F5F5]"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
            >
              Built for Creators Who Sell Online.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
            Course creators and independent business owners selling physical products often
            start on creator platforms. We help turn those storefronts into credible,
            easy-to-shop buying experiences.
          </p>
        </div>

        {/* Platforms Grid: Stan Store, Beacons, Gumroad */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {CREATOR_PLATFORMS.map((item) => (
            <article
              key={item.platform}
              className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#181818] p-7 transition-colors duration-200 hover:border-white/25 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-xs tabular-nums text-[#D6C7B2]">
                    {item.index}
                  </span>
                  <span className="text-xs text-[#A0A0A0]">{item.context}</span>
                </div>

                <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#F5F5F5]">
                  {item.platform}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0] sm:text-[15px]">
                  {item.howWeHelp}
                </p>
              </div>

              <div className="mt-7 border-t border-white/10 pt-4">
                <Link
                  to={`/contact?service=${encodeURIComponent('Store Optimization')}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#F5F5F5] transition-colors hover:text-[#D6C7B2]"
                >
                  <span>Improve your {item.platform} presence</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Supporting Outcomes Strip */}
        <div className="mt-8 grid grid-cols-1 gap-6 rounded-xl border border-white/10 bg-[#121212] p-7 sm:p-8 lg:grid-cols-3">
          {CREATOR_OUTCOMES.map((outcome) => (
            <div key={outcome.index} className="flex flex-col gap-2">
              <span className="font-mono text-xs tabular-nums text-[#D6C7B2]">
                {outcome.index} — Focus
              </span>
              <h3 className="text-base font-semibold text-[#F5F5F5]">{outcome.title}</h3>
              <p className="text-sm leading-relaxed text-[#A0A0A0]">{outcome.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
