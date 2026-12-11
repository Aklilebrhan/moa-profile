import { BatteryCharging, Check, Cpu, Sun, Zap } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';

export function SolarSystemsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="01 / Solar Engineering"
        title="Solar Systems & Solar Pumping"
        subtitle="Precision-engineered photovoltaic arrays, hybrid energy storage, and MPPT solar pumping systems built for continuous field operation."
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-[#193829] p-6 text-white shadow-lg">
              <div className="text-[11px] font-mono font-semibold text-[#9DF01B] uppercase">
                3D System Architecture · PV + VFD Drive
              </div>
              <div className="my-4 overflow-hidden rounded-2xl bg-[#101524] p-4">
                <img
                  src="/images/3d-solar-system.jpg"
                  alt="3D Solar PV Array and VFD Pump Inverter"
                  className="mx-auto h-68 w-full object-contain"
                />
              </div>
              <div className="grid grid-cols-3 gap-3 border-t border-white/15 pt-4 text-center font-mono text-xs">
                <div>
                  <div className="font-bold text-[#9DF01B]">MPPT VFD</div>
                  <div className="text-slate-300">98% Efficiency</div>
                </div>
                <div>
                  <div className="font-bold text-[#9DF01B]">IP65/66</div>
                  <div className="text-slate-300">Outdoor Rated</div>
                </div>
                <div>
                  <div className="font-bold text-[#9DF01B]">25 YRS</div>
                  <div className="text-slate-300">PV Yield Warranty</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#193829]">
              Solar Design &amp; Installation
            </div>
            <h2 className="font-heading text-3xl font-extrabold text-[#16201B]">
              Engineered for Maximum Yield &amp; Zero Fuel Dependency
            </h2>
            <p className="text-sm leading-relaxed text-[#5B6560]">
              We design and install commercial, institutional, and agricultural solar systems—eliminating diesel generator volatility and high grid tariffs. Every installation is modeled using site-specific solar irradiance, ambient temperature derating, and load-profile telemetry.
            </p>

            <ul className="space-y-3 text-sm text-[#16201B]">
              {[
                'Direct-coupled DC & AC Solar Water Pumping (0.75 kW to 110+ kW)',
                'Grid-Tied, Off-Grid & Hybrid PV Systems with LFP Battery Storage',
                'Hot-dip galvanized ground-mount, canopy & pitched-roof structures',
                'Surge protection (SPD), DC/AC isolation & remote GSM telemetry',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#9DF01B] text-[#16201B]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F5] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Sun,
                title: 'Solar-Powered Pumping',
                desc: 'MPPT variable frequency drives matched to submersible and surface pumps, with dry-run protection, tank float switches, and hybrid AC changeover.',
                highlight: false,
              },
              {
                icon: BatteryCharging,
                title: 'Hybrid Microgrids & Storage',
                desc: 'Seamless integration of solar PV, lithium iron phosphate (LFP) battery banks, and utility/generator backup for hospitals, campuses, and plants.',
                highlight: true,
              },
              {
                icon: Zap,
                title: 'Commercial & Industrial PV',
                desc: 'High-efficiency monocrystalline/bifacial arrays engineered to offset daytime industrial motor and bottling-line loads.',
                highlight: false,
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className={`rounded-2xl p-7 ${
                    card.highlight
                      ? 'bg-[#9DF01B] text-[#16201B]'
                      : 'border border-slate-200 bg-white text-[#16201B]'
                  }`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#193829] text-[#9DF01B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading mt-4 text-xl font-bold">{card.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${card.highlight ? 'text-[#16201B]/85' : 'text-[#5B6560]'}`}>
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#193829]">
          <Cpu className="h-4 w-4" />
          Solar Delivery Workflow
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: '01', title: 'Site & Load Audit', desc: 'Irradiance mapping, shading analysis, and pump/facility kW load profiling.' },
            { step: '02', title: 'PV & String Sizing', desc: 'Inverter/VFD matching, cable voltage-drop calculations, and structural CAD.' },
            { step: '03', title: 'Turnkey Installation', desc: 'Certified mounting, DC/AC combiner wiring, earthing, and lightning protection.' },
            { step: '04', title: 'Testing & Handover', desc: 'IV-curve verification, insulation resistance tests, and operator training.' },
          ].map((s) => (
            <div key={s.step} className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className="inline-block rounded-full bg-[#9DF01B] px-3 py-0.5 font-mono text-xs font-bold text-[#16201B]">
                STEP {s.step}
              </span>
              <h3 className="font-heading mt-3 text-lg font-bold text-[#16201B]">{s.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5B6560]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <CTASection title="Need a Solar System or Solar Pumping Quote?" />
    </div>
  );
}
