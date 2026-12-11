import { Check, Droplets, Gauge, Layers } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';

export function WaterSolutionsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="02 / Water Infrastructure"
        title="Water Solutions & Deep Wells"
        subtitle="Groundwater extraction, mechanized borehole drilling, electric and solar pump installation, and water works construction."
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#193829]">
              Groundwater &amp; Pumping Engineering
            </div>
            <h2 className="font-heading text-3xl font-extrabold text-[#16201B]">
              From Aquifer Siting to Pressurized Delivery
            </h2>
            <p className="text-sm leading-relaxed text-[#5B6560]">
              Reliable water infrastructure demands precision below ground and above ground. MOA Electromechanical Works executes full-cycle groundwater development—combining geophysical siting, mechanized deep-well drilling, and hydraulic-matched pumping stations.
            </p>

            <ul className="space-y-3 text-sm text-[#16201B]">
              {[
                'Vertical Electrical Sounding (VES) & hydrogeological siting',
                'Mechanized rotary & DTH borehole drilling up to 350+ meters',
                'uPVC / carbon-steel / stainless-steel casing & gravel packing',
                'Step-drawdown & constant-rate 72-hour pumping tests',
                'Electric & solar-powered submersible and surface booster stations',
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

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-[#193829] p-6 text-white shadow-lg">
              <div className="text-[11px] font-mono font-semibold text-[#9DF01B] uppercase">
                3D Pump Assembly · Multistage Submersible
              </div>
              <div className="my-4 overflow-hidden rounded-2xl bg-[#101524] p-4">
                <img
                  src="/images/3d-deep-well-pump.jpg"
                  alt="3D Stainless Steel Multistage Deep-Well Submersible Pump"
                  className="mx-auto h-68 w-full object-contain"
                />
              </div>
              <div className="grid grid-cols-3 gap-3 border-t border-white/15 pt-4 text-center font-mono text-xs">
                <div>
                  <div className="font-bold text-[#9DF01B]">AISI 304/316</div>
                  <div className="text-slate-300">Corrosion Grade</div>
                </div>
                <div>
                  <div className="font-bold text-[#9DF01B]">UP TO 350m</div>
                  <div className="text-slate-300">Drilling Depth</div>
                </div>
                <div>
                  <div className="font-bold text-[#9DF01B]">AC / SOLAR</div>
                  <div className="text-slate-300">Dual Drive Ready</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F5] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Layers,
                title: 'Mechanized Drilling & Development',
                desc: 'Modern truck-mounted rotary and DTH rigs, air-lifting development, sanitary grouting, and borehole camera inspection.',
                highlight: false,
              },
              {
                icon: Gauge,
                title: 'Electric & Solar Pump Installation',
                desc: 'Precision TDH & NPSH sizing, galvanized/HDPE riser pipes, submersible cables, check valves, and VFD/soft-starter panels.',
                highlight: true,
              },
              {
                icon: Droplets,
                title: 'Water Works & Construction',
                desc: 'Wellhead chambers, elevated steel/concrete reservoirs, transmission pipelines, booster pump houses, and public water points.',
                highlight: false,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`rounded-2xl p-7 ${
                    item.highlight
                      ? 'bg-[#9DF01B] text-[#16201B]'
                      : 'border border-slate-200 bg-white text-[#16201B]'
                  }`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#193829] text-[#9DF01B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading mt-4 text-xl font-bold">{item.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${item.highlight ? 'text-[#16201B]/85' : 'text-[#5B6560]'}`}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection title="Planning a Borehole or Pumping Station?" />
    </div>
  );
}
