import { ArrowUpRight, Monitor, ShoppingBag, Smartphone } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface PortfolioSectionProps {
  onOpenProject: (projectId: PortfolioProject['id']) => void;
}

export function PortfolioSection({ onOpenProject }: PortfolioSectionProps) {
  return (
    <section
      id="work"
      className="scroll-mt-16 border-b border-white/10 bg-[#090909] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A0A0A0]">
              Selected Work
            </p>
            <h2
              className="mt-3 font-semibold tracking-[-0.025em] text-[#F5F5F5]"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
            >
              Selected Work. Thoughtfully Built.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A0A0A0]">
            Concept Storefronts — Created by Tune Digital to demonstrate how physical-product
            brands and creators can present fashion, skincare, and electronics clearly online.
          </p>
        </div>

        {/* Portfolio Projects List */}
        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
          {PORTFOLIO_PROJECTS.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const featuredProduct = project.products[0];
            const secondaryProduct = project.products[1];

            return (
              <article
                key={project.id}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Text & Metadata Column */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#A0A0A0]">
                    <span className="font-mono tabular-nums text-[#D6C7B2]">
                      PROJECT {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.conceptLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.industry}</span>
                  </div>

                  <h3 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-[#F5F5F5] sm:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-base font-medium leading-snug text-[#F5F5F5]/90">
                    {project.tagline}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
                    {project.description}
                  </p>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#A0A0A0]">
                      Services Delivered
                    </p>
                    <p className="mt-2 text-sm text-[#F5F5F5]">
                      {project.servicesDelivered.join('  ·  ')}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project.id)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F5F5F5] px-5 py-2.5 text-sm font-semibold text-[#090909] transition-all duration-150 hover:bg-white active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Interactive Preview</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <span className="inline-flex items-center gap-2 text-xs text-[#A0A0A0]">
                      <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Desktop</span>
                      <span aria-hidden="true">+</span>
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Mobile</span>
                    </span>
                  </div>
                </div>

                {/* Desktop + Mobile Mockup Showcase Column */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="relative rounded-2xl border border-white/10 bg-[#121212] p-4 pb-10 sm:p-7 sm:pb-12">
                    {/* Large Desktop Mockup Frame */}
                    <div
                      className="overflow-hidden rounded-xl border border-white/15 shadow-2xl"
                      style={{ backgroundColor: project.themeBg, color: project.themeText }}
                    >
                      {/* Browser Chrome */}
                      <div className="flex items-center justify-between border-b border-white/10 bg-black/30 px-4 py-2.5">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2 w-2 rounded-full bg-white/20" />
                          <span className="h-2 w-2 rounded-full bg-white/20" />
                          <span className="h-2 w-2 rounded-full bg-white/20" />
                        </div>
                        <span className="text-[11px] text-white/60">
                          {project.id}.concept-store.studio
                        </span>
                        <span className="text-[10px] tracking-wider uppercase text-white/45">
                          Concept
                        </span>
                      </div>

                      {/* Storefront Header */}
                      <div
                        className="flex items-center justify-between border-b px-4 py-3 sm:px-6"
                        style={{ borderColor: project.themeBorder }}
                      >
                        <span
                          className={`text-sm font-semibold tracking-[0.18em] uppercase ${
                            project.id === 'atelier' ? 'font-serif text-base' : ''
                          }`}
                        >
                          {project.title}
                        </span>
                        <div
                          className="hidden items-center gap-4 text-[11px] sm:flex"
                          style={{ color: project.themeMuted }}
                        >
                          {project.storeNav.slice(0, 3).map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-[11px]">
                          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Bag (0)</span>
                        </span>
                      </div>

                      {/* Storefront Hero Area */}
                      <button
                        type="button"
                        onClick={() => onOpenProject(project.id)}
                        aria-label={`Launch interactive storefront preview for ${project.title}`}
                        className="group relative block w-full text-left cursor-pointer"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <StudioImage
                            src={project.heroImage}
                            alt={`${project.title} desktop storefront showcase`}
                            fallbackTitle={project.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                          <div className="absolute bottom-4 left-4 right-24 sm:bottom-6 sm:left-6 sm:right-32">
                            <p
                              className="text-[10px] font-medium tracking-[0.16em] uppercase"
                              style={{ color: project.accentHex }}
                            >
                              {project.industry}
                            </p>
                            <p
                              className={`mt-1 text-lg font-medium leading-tight text-white sm:text-2xl ${
                                project.id === 'atelier' ? 'font-serif text-2xl sm:text-3xl' : ''
                              }`}
                            >
                              {project.storeHeadline}
                            </p>
                          </div>
                        </div>
                      </button>

                      {/* Storefront Sub-grid Strip */}
                      <div
                        className="grid grid-cols-2 gap-3 border-t p-4 sm:px-6"
                        style={{ borderColor: project.themeBorder }}
                      >
                        {[featuredProduct, secondaryProduct].map((prod) => (
                          <div
                            key={prod.id}
                            className="flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5"
                            style={{
                              borderColor: project.themeBorder,
                              backgroundColor: project.themeSurface,
                            }}
                          >
                            <div className="min-w-0">
                              <p className="truncate text-xs font-medium">{prod.name}</p>
                              <p
                                className="mt-0.5 text-[11px]"
                                style={{ color: project.themeMuted }}
                              >
                                {prod.category}
                              </p>
                            </div>
                            <span className="shrink-0 text-xs font-semibold tabular-nums">
                              ${prod.price}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Overlapping Mobile Mockup Frame */}
                    <button
                      type="button"
                      onClick={() => onOpenProject(project.id)}
                      aria-label={`Open mobile storefront preview for ${project.title}`}
                      className="group absolute bottom-3 right-3 z-20 w-[140px] overflow-hidden rounded-[20px] border border-white/20 text-left shadow-[0_20px_50px_rgba(0,0,0,0.85)] transition-transform duration-200 hover:-translate-y-1 sm:bottom-4 sm:right-5 sm:w-[172px] cursor-pointer"
                      style={{ backgroundColor: project.themeSurface, color: project.themeText }}
                    >
                      <div
                        className="flex items-center justify-between border-b px-3 py-2"
                        style={{ borderColor: project.themeBorder }}
                      >
                        <span className="text-[9px] font-semibold tracking-[0.14em] uppercase">
                          {project.title}
                        </span>
                        <span className="text-[9px]" style={{ color: project.themeMuted }}>
                          Mobile
                        </span>
                      </div>
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <StudioImage
                          src={project.secondaryImage}
                          alt={`${project.title} mobile product view`}
                          fallbackTitle={project.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="p-2.5 sm:p-3">
                        <p className="truncate text-[11px] font-medium">{secondaryProduct.name}</p>
                        <div className="mt-1.5 flex items-center justify-between">
                          <span className="text-[11px] font-semibold tabular-nums">
                            ${secondaryProduct.price}
                          </span>
                          <span
                            className="rounded px-2 py-0.5 text-[9px] font-semibold"
                            style={{
                              backgroundColor: project.themeText,
                              color: project.themeBg,
                            }}
                          >
                            Preview
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
