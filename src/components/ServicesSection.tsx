import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  LayoutGrid,
  Megaphone,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/studioData';

const ICON_MAP: Record<ServiceItem['iconName'], typeof LayoutGrid> = {
  LayoutGrid,
  SlidersHorizontal,
  Search,
  Megaphone,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-16 border-b border-white/10 bg-[#121212] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A0A0A0]">
              Services
            </p>
            <h2
              className="mt-3 font-semibold tracking-[-0.025em] text-[#F5F5F5]"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
            >
              Focused Services for Online Sellers.
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#F5F5F5] transition-colors hover:text-[#D6C7B2]"
          >
            <span>Let&apos;s Improve Your Store</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-16">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#181818] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121212] text-[#D6C7B2] transition-colors duration-200 group-hover:border-white/20 group-hover:text-[#F5F5F5]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#A0A0A0]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#F5F5F5]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-white/10 pt-4">
                  <p className="text-xs leading-relaxed text-[#A0A0A0]">
                    {service.deliverables.join(' · ')}
                  </p>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#F5F5F5] transition-colors group-hover:text-[#D6C7B2]"
                  >
                    <span>Inquire about {service.title}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
