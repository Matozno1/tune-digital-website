import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { StudioImage } from './StudioImage';
import type { PortfolioProject } from '../data/studioData';

interface HeroSectionProps {
  onOpenProject: (projectId: PortfolioProject['id']) => void;
}

export function HeroSection({ onOpenProject }: HeroSectionProps) {
  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#090909]">
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Warm subtle studio lighting behind mockup composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[12%] h-[520px] w-[520px] rounded-full opacity-[0.07] blur-[120px]"
        style={{ background: 'radial-gradient(circle, #E5D9C5 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8 lg:pb-28 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A0A0A0]">
              Storefront Design &amp; Optimization
            </p>

            <h1
              className="mt-5 font-semibold tracking-[-0.03em] text-[#F5F5F5]"
              style={{
                fontSize: 'clamp(2.25rem, 4.1vw, 3.75rem)',
                lineHeight: 1.07,
                textWrap: 'balance',
              }}
            >
              Turn Your Online Store Into a Better Selling Experience.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.65] text-[#A0A0A0] sm:text-lg">
              We help creators and online business owners build, improve, and optimize their
              storefronts so their products are presented professionally and customers can shop
              with confidence.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F5F5F5] px-6 py-3 text-sm font-semibold text-[#090909] transition-all duration-150 hover:bg-white active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <span>Let&apos;s Improve Your Store</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={scrollToWork}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#121212] px-6 py-3 text-sm font-medium text-[#F5F5F5] transition-all duration-150 hover:border-white/30 hover:bg-[#181818] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Our Work</span>
                <ArrowDownRight className="h-4 w-4 text-[#A0A0A0]" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-6 text-xs text-[#A0A0A0]">
              <span>Online Store Design</span>
              <span aria-hidden="true">·</span>
              <span>Store Optimization</span>
              <span aria-hidden="true">·</span>
              <span>SEO</span>
              <span aria-hidden="true">·</span>
              <span>Digital Marketing</span>
            </div>
          </motion.div>

          {/* Right Column: Layered Desktop & Mobile E-Commerce Mockup Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-[620px] pb-10 sm:pb-12 lg:pb-10">
              {/* Rear Depth Layer: Form Tech Hardware Storefront Peek */}
              <button
                type="button"
                onClick={() => onOpenProject('form-tech')}
                aria-label="Preview Form Tech concept storefront"
                className="group absolute -top-5 right-2 z-0 hidden w-[74%] overflow-hidden rounded-xl border border-white/10 bg-[#121212] text-left shadow-xl transition-transform duration-200 hover:-translate-y-1 sm:block cursor-pointer"
              >
                <div className="flex items-center justify-between border-b border-white/10 bg-[#16181C] px-3.5 py-2">
                  <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F2F4F7]">
                    FORM TECH
                  </span>
                  <span className="text-[10px] text-[#98A1AE]">Audio · Hardware</span>
                </div>
                <div className="relative h-28 w-full overflow-hidden">
                  <StudioImage
                    src="/src/assets/images/form_tech_hero_1796164287721.jpg"
                    alt="Form Tech precision wireless headphones on dark slate"
                    loading="eager"
                    fallbackTitle="FORM TECH"
                    className="h-full w-full object-cover opacity-75 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1013] via-transparent to-transparent" />
                </div>
              </button>

              {/* Primary Desktop Storefront Window: ATELIER */}
              <div className="relative z-10 mt-0 overflow-hidden rounded-xl border border-white/15 bg-[#121212] shadow-[0_30px_80px_rgba(0,0,0,0.75)] sm:mt-8 sm:mr-10">
                {/* Browser Chrome */}
                <div className="flex items-center justify-between border-b border-white/10 bg-[#151515] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                  </div>
                  <div className="rounded bg-[#0C0C0C] px-3 py-0.5 text-[10px] tracking-wide text-[#A0A0A0]">
                    atelier-concept.store
                  </div>
                  <span className="text-[10px] text-[#A0A0A0]">Desktop</span>
                </div>

                {/* Storefront Inside Browser */}
                <div className="bg-[#11100F] text-[#F5F2EC]">
                  {/* Store Navigation Bar */}
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 sm:px-5">
                    <span className="font-serif text-sm font-medium tracking-[0.18em] uppercase">
                      ATELIER
                    </span>
                    <div className="hidden items-center gap-4 text-[11px] text-[#A8A298] sm:flex">
                      <span>Outerwear</span>
                      <span>Knitwear</span>
                      <span>Leather</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#F5F2EC]">
                      <ShoppingBag className="h-3 w-3" aria-hidden="true" />
                      <span>Bag (1)</span>
                    </span>
                  </div>

                  {/* Storefront Hero Banner */}
                  <button
                    type="button"
                    onClick={() => onOpenProject('atelier')}
                    aria-label="Open interactive preview for Atelier fashion store"
                    className="group relative block w-full text-left cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <StudioImage
                        src="/src/assets/images/atelier_fashion_hero_1796164285401.jpg"
                        alt="Atelier luxury wool trench coat and leather bag editorial"
                        loading="eager"
                        fallbackTitle="ATELIER"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#11100F] via-[#11100F]/35 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-4 sm:left-5 sm:right-5">
                        <div>
                          <p className="text-[10px] tracking-[0.16em] uppercase text-[#D6C7B2]">
                            Autumn Collection
                          </p>
                          <p className="mt-0.5 font-serif text-lg font-medium leading-tight text-[#F5F2EC] sm:text-xl">
                            Architectural Outerwear
                          </p>
                        </div>
                        <span className="rounded bg-[#F5F2EC] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#11100F] transition-colors group-hover:bg-white whitespace-nowrap shrink-0">
                          Preview Store
                        </span>
                      </div>
                    </div>
                  </button>

                  {/* Minimal Storefront Product Row */}
                  <div className="grid grid-cols-2 gap-3 p-4 sm:px-5 sm:py-4">
                    <button
                      type="button"
                      onClick={() => onOpenProject('atelier')}
                      className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#181715] p-2 text-left transition-colors hover:border-white/25 cursor-pointer"
                    >
                      <div className="h-11 w-10 shrink-0 overflow-hidden rounded bg-[#222]">
                        <StudioImage
                          src="/src/assets/images/atelier_fashion_product_1796164287050.jpg"
                          alt="Merino Rollneck and Tailored Trousers"
                          loading="eager"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-medium text-[#F5F2EC]">
                          Merino Knit Set
                        </p>
                        <p className="text-[11px] tabular-nums text-[#A8A298]">$390.00</p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenProject('atelier')}
                      className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#181715] p-2 text-left transition-colors hover:border-white/25 cursor-pointer"
                    >
                      <div className="h-11 w-10 shrink-0 overflow-hidden rounded bg-[#222]">
                        <StudioImage
                          src="/src/assets/images/atelier_fashion_hero_1796164285401.jpg"
                          alt="Double-Faced Wool Coat"
                          loading="eager"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-medium text-[#F5F2EC]">
                          Wool Trench Coat
                        </p>
                        <p className="text-[11px] tabular-nums text-[#A8A298]">$680.00</p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Overlapping Foreground Mobile Mockup: NUVÉ SKIN */}
              <button
                type="button"
                onClick={() => onOpenProject('nuve-skin')}
                aria-label="Open interactive preview for Nuvé Skin skincare store"
                className="group absolute -bottom-2 right-0 z-20 w-[168px] overflow-hidden rounded-[22px] border border-white/20 bg-[#161412] text-left shadow-[0_24px_60px_rgba(0,0,0,0.85)] transition-transform duration-200 hover:-translate-y-1 sm:bottom-0 sm:w-[200px] cursor-pointer"
              >
                {/* Mobile Speaker Bar */}
                <div className="flex items-center justify-between px-3.5 pb-1.5 pt-2.5">
                  <span className="text-[9px] font-semibold tracking-[0.16em] uppercase text-[#F6F2EB]">
                    NUVÉ SKIN
                  </span>
                  <span className="h-1 w-6 rounded-full bg-white/20" aria-hidden="true" />
                  <ShoppingBag className="h-3 w-3 text-[#C9B396]" aria-hidden="true" />
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <StudioImage
                    src="/src/assets/images/nuve_skincare_hero_1796164286738.jpg"
                    alt="Nuvé Skin botanical serum dropper and ceramic balm jar"
                    loading="eager"
                    fallbackTitle="NUVÉ SKIN"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161412]/80 via-transparent to-transparent" />
                </div>

                <div className="p-3">
                  <p className="text-[9px] tracking-[0.12em] uppercase text-[#C9B396]">
                    Botanical Serum
                  </p>
                  <p className="mt-0.5 truncate text-xs font-medium text-[#F6F2EB]">
                    Replenishing Complex
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs font-semibold tabular-nums text-[#F6F2EB]">
                      $78.00
                    </span>
                    <span className="rounded bg-[#F6F2EB] px-2 py-0.5 text-[9px] font-semibold text-[#161412]">
                      Add to Bag
                    </span>
                  </div>
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
