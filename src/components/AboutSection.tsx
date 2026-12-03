import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AUDIENCE_PROFILES } from '../data/studioData';
import { StudioImage } from './StudioImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-white/10 bg-[#090909] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Visual Composition */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
              <StudioImage
                src="/src/assets/images/studio_about_editorial_1796164288211.jpg"
                alt="Tune Digital studio desk with calibrated display and design grid system"
                fallbackTitle="TUNE DIGITAL STUDIO"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-4 sm:bottom-6 sm:left-6 sm:right-6">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#D6C7B2]">
                    Tune Digital
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F5F5F5]">
                    Commerce Strategy · Interface Craft · Engineering
                  </p>
                </div>
                <span className="text-xs text-[#A0A0A0]">Digital Commerce Studio</span>
              </div>
            </div>
          </div>

          {/* Copy & Target Audience Alignment */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A0A0A0]">
                About the Studio
              </p>
              <h2
                className="mt-3 font-semibold tracking-[-0.025em] text-[#F5F5F5]"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
              >
                Good Storefronts Make Every Product Easier to Trust.
              </h2>

              <p className="mt-6 text-base leading-[1.7] text-[#A0A0A0] sm:text-lg">
                Tune Digital works with course creators and business owners who sell physical
                products online. Whether you&apos;re using Stan Store, Beacons, Gumroad, or a
                dedicated storefront, we help turn basic product pages into clear,
                professional shopping experiences that attract buyers and build confidence.
              </p>
            </div>

            <div className="mt-10 rounded-xl border border-white/10 bg-[#121212] p-6 sm:p-7">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F5F5]">
                Who We Work With
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {AUDIENCE_PROFILES.map((profile, idx) => (
                  <div
                    key={profile}
                    className="flex items-center gap-3 border-b border-white/10 pb-2.5 text-sm text-[#A0A0A0] last:border-b-0 sm:last:border-b"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#D6C7B2]">
                      0{idx + 1}
                    </span>
                    <span className="text-[#F5F5F5]/90">{profile}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between pt-2">
                <span className="text-xs text-[#A0A0A0]">
                  Built for physical-product sellers &amp; creators
                </span>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F5F5] transition-colors hover:text-[#D6C7B2] whitespace-nowrap shrink-0"
                >
                  <span>Let&apos;s Improve Your Store</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
