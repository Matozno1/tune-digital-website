import { PROCESS_STAGES } from '../data/studioData';

export function ProcessSection() {
  return (
    <section className="border-b border-white/10 bg-[#121212] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A0A0A0]">
            Our Process
          </p>
          <h2
            className="mt-3 font-semibold tracking-[-0.025em] text-[#F5F5F5]"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
          >
            From First Conversation to Launch.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {PROCESS_STAGES.map((stage, idx) => (
            <div
              key={stage.step}
              className="relative flex flex-col justify-between rounded-xl border border-white/10 bg-[#181818] p-7"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-medium tabular-nums text-[#D6C7B2]">
                    {stage.step}
                  </span>
                  <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
                  {idx < PROCESS_STAGES.length - 1 && (
                    <span className="hidden text-xs text-[#A0A0A0] lg:inline" aria-hidden="true">
                      →
                    </span>
                  )}
                </div>

                <h3 className="mt-6 text-lg font-semibold tracking-tight text-[#F5F5F5]">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A0A0A0]">
                  {stage.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
