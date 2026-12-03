import { VALUE_PILLARS } from '../data/studioData';

export function ValueSection() {
  return (
    <section className="border-b border-white/10 bg-[#090909] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A0A0A0]">
              Studio Philosophy
            </p>
            <h2
              className="mt-3 font-semibold tracking-[-0.025em] text-[#F5F5F5]"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
            >
              More Than Just an Online Store.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#A0A0A0] lg:col-span-5 lg:text-base">
            A storefront shapes how customers judge your products before they ever read a
            description. We combine deliberate visual craft with reliable commerce structure.
          </p>
        </div>

        {/* Three Visually Distinct Editorial Content Blocks */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12">
          {/* Block 01 — Featured Wide Architectural Card */}
          <article className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#121212] p-7 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs tabular-nums text-[#D6C7B2]">
                  {VALUE_PILLARS[0].index} — Foundation
                </span>
                <span className="text-xs text-[#A0A0A0]">Brand Alignment</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#F5F5F5] sm:text-2xl">
                {VALUE_PILLARS[0].title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#F5F5F5]/90">
                {VALUE_PILLARS[0].description}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0]">
                {VALUE_PILLARS[0].detail}
              </p>
            </div>

            {/* Distinct Visual Grid Composition Cue */}
            <div
              aria-hidden="true"
              className="mt-8 grid grid-cols-3 gap-2 rounded-lg border border-white/10 bg-[#181818] p-3"
            >
              <div className="col-span-2 h-14 rounded border border-white/10 bg-[#121212] p-2">
                <div className="h-1.5 w-12 rounded-full bg-[#D6C7B2]/60" />
                <div className="mt-2 h-1.5 w-24 rounded-full bg-white/15" />
              </div>
              <div className="h-14 rounded border border-white/10 bg-[#121212]" />
            </div>
          </article>

          {/* Blocks 02 & 03 — Stacked / Paired Architectural Column */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {/* Block 02 */}
            <article className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#181818] p-7 sm:p-8">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-xs tabular-nums text-[#D6C7B2]">
                    {VALUE_PILLARS[1].index} — Usability
                  </span>
                  <span className="text-xs text-[#A0A0A0]">Shopping Flow</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#F5F5F5]">
                  {VALUE_PILLARS[1].title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F5F5]/90 sm:text-base">
                  {VALUE_PILLARS[1].description}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0]">
                  {VALUE_PILLARS[1].detail}
                </p>
              </div>

              {/* Distinct Checkout Flow Step Cue */}
              <div
                aria-hidden="true"
                className="mt-8 flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#121212] px-3.5 py-3 text-[11px] text-[#A0A0A0]"
              >
                <span className="text-[#F5F5F5]">Catalog</span>
                <span className="h-px flex-1 bg-white/15" />
                <span className="text-[#F5F5F5]">Product</span>
                <span className="h-px flex-1 bg-white/15" />
                <span className="text-[#D6C7B2]">Checkout</span>
              </div>
            </article>

            {/* Block 03 */}
            <article className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#121212] p-7 sm:p-8">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-xs tabular-nums text-[#D6C7B2]">
                    {VALUE_PILLARS[2].index} — Longevity
                  </span>
                  <span className="text-xs text-[#A0A0A0]">Scalable System</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#F5F5F5]">
                  {VALUE_PILLARS[2].title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F5F5]/90 sm:text-base">
                  {VALUE_PILLARS[2].description}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0]">
                  {VALUE_PILLARS[2].detail}
                </p>
              </div>

              {/* Distinct Modular Growth Bar Cue */}
              <div
                aria-hidden="true"
                className="mt-8 flex items-end gap-2 rounded-lg border border-white/10 bg-[#181818] px-4 py-3"
              >
                <div className="h-4 flex-1 rounded-sm bg-white/10" />
                <div className="h-6 flex-1 rounded-sm bg-white/15" />
                <div className="h-8 flex-1 rounded-sm bg-white/20" />
                <div className="h-10 flex-1 rounded-sm bg-[#D6C7B2]/45" />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
