import { Building2, Droplet, Globe2, Landmark } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';

const SECTORS = [
  {
    icon: Droplet,
    title: 'Packaged Water Companies',
    subtitle: 'High-Yield Bottling & Beverage Plants',
    desc: 'Continuous-duty deep boreholes, sanitary stainless-steel booster skids, RO feed pumping, and daytime solar PV arrays that slash bottling energy costs.',
    deliverables: [
      'Twin-borehole redundancy & automated changeover',
      'Sanitary AISI 316 piping & VFD constant-pressure manifolds',
      'Industrial solar PV offsetting daytime plant demand',
    ],
  },
  {
    icon: Building2,
    title: 'Institutions & Campuses',
    subtitle: 'Universities, Hospitals & Industrial Facilities',
    desc: 'Uninterrupted water supply and hybrid solar microgrids engineered for 24/7 critical facilities where water and power outages are unacceptable.',
    deliverables: [
      'Hybrid solar + battery + generator ATS integration',
      'Elevated & ground reservoir pumping automation',
      'Preventive SLA maintenance & operator training',
    ],
  },
  {
    icon: Globe2,
    title: 'NGOs & Humanitarian Programs',
    subtitle: 'Rural WASH, Schools & Refugee/Community Water',
    desc: 'Transparent BoQ & tender compliance, rapid field mobilization, and zero-diesel solar pumping stations built for remote, off-grid sustainability.',
    deliverables: [
      'Donor-compliant technical specs & BoQ reporting',
      'MPPT solar-powered deep-well water points',
      'Community technician capacity building',
    ],
  },
  {
    icon: Landmark,
    title: 'Government Offices & Utilities',
    subtitle: 'Municipal Water Boards & Public Infrastructure',
    desc: 'Grade-1 licensed execution for municipal borehole networks, public irrigation schemes, and electromechanical rehabilitation of aging pump stations.',
    deliverables: [
      'High-capacity vertical turbine & submersible stations',
      'Tender evaluation, supervision & commissioning QA',
      'Full as-built documentation & warranty backing',
    ],
  },
];

export function WhoWeServePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Client Sectors"
        title="Who We Serve"
        subtitle="Tailored solar, deep-well, and electromechanical engineering for private industry, public utilities, institutions, and humanitarian partners."
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-7 md:grid-cols-2">
          {SECTORS.map((sec, idx) => {
            const Icon = sec.icon;
            const isLime = idx === 1;
            return (
              <div
                key={sec.title}
                className={`flex flex-col justify-between rounded-2xl p-7 transition-shadow hover:shadow-md ${
                  isLime
                    ? 'bg-[#9DF01B] text-[#16201B]'
                    : 'border border-slate-200 bg-white text-[#16201B]'
                }`}
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#193829] text-[#9DF01B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-heading text-xl font-bold">
                        {sec.title}
                      </h2>
                      <div className={`text-xs font-semibold ${isLime ? 'text-[#193829]' : 'text-[#5B6560]'}`}>
                        {sec.subtitle}
                      </div>
                    </div>
                  </div>
                  <p className={`mt-4 text-sm leading-relaxed ${isLime ? 'text-[#16201B]/85' : 'text-[#5B6560]'}`}>
                    {sec.desc}
                  </p>
                </div>

                <ul className={`mt-5 space-y-2 border-t pt-4 text-xs ${isLime ? 'border-[#16201B]/15 text-[#16201B]' : 'border-slate-200 text-[#16201B]'}`}>
                  {sec.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2 font-medium">
                      <span className={`h-2 w-2 rounded-full ${isLime ? 'bg-[#193829]' : 'bg-[#9DF01B]'}`} />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <CTASection title="Partner With MOA for Your Sector" />
    </div>
  );
}
