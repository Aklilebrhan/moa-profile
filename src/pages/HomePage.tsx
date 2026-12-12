import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { COMPANY_INFO, KEY_FIGURES, MAIN_SERVICES } from '../data/companyData';
import { CTASection } from '../components/CTASection';

const TICKER_ITEMS = [
  'Solar Systems Design & Installation',
  'Deep Wells & Pumping Systems',
  'Electromechanical Supply',
  'Water Works & Construction',
  'Solar-Powered Pumping',
  'Engineering & BoQ Consultancy',
];

const CAPABILITY_BARS = [
  { label: 'Solar & Hybrid PV Engineering', pct: 95 },
  { label: 'Deep-Well & Pumping Reliability', pct: 98 },
  { label: 'Turnkey Electromechanical Delivery', pct: 92 },
];

export function HomePage() {
  return (
    <div>
      {/* 1. HERO SECTION (Soft Off-White #F4F6F5 + Staggered 3-Panel Visual Collage) */}
      <section className="relative overflow-hidden bg-[#F4F6F5] py-14 md:py-20">
        <div className="hero-dots pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5">
              <span className="inline-flex items-center">
                <span className="h-3.5 w-3.5 rounded-full bg-[#9DF01B]" />
                <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-[#193829]" />
              </span>
              <span className="text-xs font-semibold text-[#193829]">
                {COMPANY_INFO.contractorGrade}
              </span>
            </div>

            <h1 className="font-heading mt-4 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#16201B] sm:text-5xl">
              Powering Water &amp; Energy Infrastructure with Precision
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#5B6560] sm:text-base">
              {COMPANY_INFO.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#193829] px-6 py-3.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#214634]"
              >
                Request a Site Survey
                <ArrowRight className="h-4 w-4 text-[#9DF01B]" />
              </Link>
              <Link
                to="/solar-systems"
                className="text-xs font-semibold text-[#16201B] underline decoration-[#193829]/40 underline-offset-4 transition-colors hover:text-[#193829]"
              >
                View All Services
              </Link>
            </div>
          </div>

          {/* Right Half-Circle / Arch-Cornered Collage + Circular Stamp Badge */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto grid max-w-lg grid-cols-2 items-center gap-3.5">
              {/* Left Column (offset down slightly, big left outer curves) */}
              <div className="space-y-3.5 pt-8">
                <div className="overflow-hidden rounded-tl-[72px] rounded-tr-2xl rounded-bl-2xl rounded-br-2xl border border-slate-200/80 bg-[#101524] shadow-md">
                  <img
                    src="/images/3d-solar-system.jpg"
                    alt="3D Solar PV and VFD Inverter System"
                    className="h-44 w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-tl-2xl rounded-tr-2xl rounded-bl-[72px] rounded-br-2xl border border-slate-200/80 bg-white shadow-md">
                  <img
                    src="/images/project-drilling-rig.jpg"
                    alt="Mechanized Borehole Drilling Rig"
                    className="h-36 w-full object-cover"
                  />
                </div>
              </div>

              {/* Right Column (taller, big right half-circle outer curves) */}
              <div className="space-y-3.5 pb-6">
                <div className="overflow-hidden rounded-tl-2xl rounded-tr-[88px] rounded-bl-2xl rounded-br-2xl border border-slate-200/80 bg-[#101524] shadow-md">
                  <img
                    src="/images/3d-deep-well-pump.jpg"
                    alt="3D Multistage Submersible Deep-Well Pump"
                    className="h-52 w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[88px] border border-slate-200/80 bg-[#101524] shadow-md">
                  <img
                    src="/images/3d-control-switchgear.jpg"
                    alt="3D Booster Skid and Control Switchgear"
                    className="h-40 w-full object-cover"
                  />
                </div>
              </div>

              {/* Overlapping Circular Badge */}
              <div className="absolute bottom-4 left-4 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-[#193829] text-center shadow-xl sm:left-6">
                <div>
                  <div className="text-[9px] font-bold tracking-[0.18em] text-[#9DF01B] uppercase">
                    WORKU PLC
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold leading-tight text-white">
                    Site Survey
                    <br />
                    Ready
                  </div>
                </div>
              </div>

              {/* Lime Sparkle Accent */}
              <Sparkles className="absolute -bottom-1 right-3 h-6 w-6 text-[#9DF01B]" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. DARK FOREST GREEN SERVICE TICKER BAR */}
      <div className="bg-[#193829] py-3.5 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 text-xs font-medium tracking-wide">
          {TICKER_ITEMS.map((item, idx) => (
            <div key={item} className="flex items-center gap-5">
              <span>{item}</span>
              {idx < TICKER_ITEMS.length - 1 && (
                <span className="text-base font-bold text-[#9DF01B]">*</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 3. ABOUT & CAPABILITIES SECTION + PROGRESS BARS + KEY FIGURES */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left 2-Photo Collage */}
            <div className="relative lg:col-span-5">
              <div className="grid gap-4">
                <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                  <img
                    src="/images/project-solar-borehole.jpg"
                    alt="Solar-powered deep well pumping station"
                    className="h-52 w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                  <img
                    src="/images/project-water-plant.jpg"
                    alt="Industrial water plant pump room"
                    className="h-44 w-full object-cover"
                  />
                </div>
              </div>

              <div className="absolute right-4 top-1/2 flex h-20 w-20 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-[#193829] text-center shadow-lg">
                <span className="text-[10px] font-bold leading-tight text-[#9DF01B]">
                  15+ YRS
                  <br />
                  <span className="text-white">FIELD</span>
                </span>
              </div>
            </div>

            {/* Right Story + Progress Bars */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5">
                <span className="inline-flex items-center">
                  <span className="h-3.5 w-3.5 rounded-full bg-[#9DF01B]" />
                  <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-[#193829]" />
                </span>
                <span className="text-xs font-semibold text-[#193829]">About Us</span>
              </div>

              <h2 className="font-heading mt-3 text-3xl font-extrabold tracking-tight text-[#16201B] sm:text-4xl">
                Single-Point Accountability for Water &amp; Solar Systems
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#5B6560]">
                Worku PLC unites hydrogeologists, mechanical &amp; electrical engineers, and solar PV architects. From BoQ preparation and mechanized borehole drilling to VFD pump commissioning, we engineer systems built for decades of uptime.
              </p>

              {/* Progress Bars with Lime Thumbs */}
              <div className="mt-7 space-y-5">
                {CAPABILITY_BARS.map((bar) => (
                  <div key={bar.label}>
                    <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#16201B]">
                      <span>{bar.label}</span>
                      <span className="font-mono">{bar.pct}%</span>
                    </div>
                    <div className="relative h-2 w-full rounded-full bg-slate-200">
                      <div
                        className="relative h-2 rounded-full bg-[#193829]"
                        style={{ width: `${bar.pct}%` }}
                      >
                        <span className="absolute -right-2 -top-1.5 h-5 w-5 rounded-full border-2 border-[#9DF01B] bg-white shadow" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#193829] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#214634]"
              >
                About Us
                <ArrowRight className="h-4 w-4 text-[#9DF01B]" />
              </Link>
            </div>
          </div>

          {/* Key Figures Strip with Overlapping Dot Dividers */}
          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-slate-200 pt-12 md:grid-cols-4">
            {KEY_FIGURES.map((fig, i) => (
              <div key={fig.label} className="relative flex items-center justify-between pr-4">
                <div>
                  <div className="font-heading text-3xl font-extrabold text-[#16201B] sm:text-4xl">
                    {fig.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#5B6560]">
                    {fig.label}
                  </div>
                </div>
                {i < KEY_FIGURES.length - 1 && (
                  <span className="hidden items-center md:inline-flex">
                    <span className="h-3 w-3 rounded-full bg-[#9DF01B]" />
                    <span className="-ml-1.5 h-3 w-3 rounded-full bg-[#193829]" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DARK FOREST GREEN SERVICES SECTION (Center Card Highlighted in Electric Lime + 3D Figures) */}
      <section className="bg-[#193829] text-white">
        <div className="hatch-band h-4 w-full" />

        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="inline-flex items-center">
                  <span className="h-3.5 w-3.5 rounded-full bg-[#9DF01B]" />
                  <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-white/30" />
                </span>
                <span className="text-xs font-semibold text-[#9DF01B]">
                  Our Services
                </span>
              </div>
              <h2 className="font-heading mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Integrated Electromechanical &amp; Solar Solutions
              </h2>
            </div>

            <Link
              to="/engineering-consultancy"
              className="inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#16201B] transition-colors hover:bg-[#9DF01B] md:self-auto"
            >
              View All Services
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* 3-Column Card Grid: Dark / Electric Lime / Dark */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {MAIN_SERVICES.map((service, idx) => {
              const isHighlighted = idx === 1;
              return (
                <Link
                  key={service.id}
                  to={service.path}
                  className={`group flex flex-col justify-between rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 ${
                    isHighlighted
                      ? 'bg-[#9DF01B] text-[#16201B] shadow-xl'
                      : 'border border-white/15 bg-[#214634] text-white hover:border-[#9DF01B]/60'
                  }`}
                >
                  <div>
                    <div className="overflow-hidden rounded-xl bg-[#101524] p-3">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="animate-float-3d h-44 w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <h3 className="font-heading mt-5 text-xl font-bold">
                      {service.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isHighlighted ? 'text-[#16201B]/80' : 'text-slate-300'
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>

                  <div
                    className={`mt-5 inline-flex items-center gap-1.5 text-xs font-bold ${
                      isHighlighted ? 'text-[#16201B]' : 'text-[#9DF01B]'
                    }`}
                  >
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="hatch-band h-4 w-full" />
      </section>

      {/* 5. CTA SECTION */}
      <CTASection />
    </div>
  );
}
