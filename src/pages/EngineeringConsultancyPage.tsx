import { ClipboardCheck, Compass, FileSpreadsheet, FileText, SearchCheck, Shield } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';

const CONSULTANCY_SERVICES = [
  {
    icon: Compass,
    title: 'Electromechanical & Hydraulic Design',
    desc: 'Detailed CAD schematics, single-line diagrams (SLDs), pump head/flow curves, pipe network modeling, and solar PV layouts.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Bill of Quantities (BoQ) & Costing',
    desc: 'Granular, market-benchmarked BoQs covering civil, hydraulic, electrical, and solar hardware with zero hidden contingencies.',
  },
  {
    icon: FileText,
    title: 'Tender & Bid Documents',
    desc: 'Preparation of technical specifications, employer requirements, and FIDIC/public-procurement compliant bidding packages.',
  },
  {
    icon: SearchCheck,
    title: 'Procurement Evaluation',
    desc: 'Independent technical bid evaluation, vendor factory-test vetting, and equipment compliance verification before award.',
  },
  {
    icon: Shield,
    title: 'Technical Assessment & Audits',
    desc: 'Forensic audits of underperforming boreholes, failing pump stations, harmonic distortion, and energy-efficiency retrofits.',
  },
  {
    icon: ClipboardCheck,
    title: 'Construction Supervision',
    desc: 'On-site resident engineering, contractor milestone sign-off, material inspection, and quality assurance through handover.',
  },
];

export function EngineeringConsultancyPage() {
  return (
    <div>
      <PageHeader
        eyebrow="03 / Advisory & Design"
        title="Engineering & Consultancy"
        subtitle="Independent technical design, BoQ preparation, tender documentation, procurement evaluation, and construction supervision."
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-[#193829] p-6 text-white shadow-lg">
              <div className="text-[11px] font-mono font-semibold text-[#9DF01B] uppercase">
                3D System Architecture · Booster Skid &amp; MCC
              </div>
              <div className="my-4 overflow-hidden rounded-2xl bg-[#101524] p-4">
                <img
                  src="/images/3d-control-switchgear.jpg"
                  alt="3D Electromechanical Booster Skid and Control Switchgear"
                  className="mx-auto h-68 w-full object-contain"
                />
              </div>
              <div className="grid grid-cols-3 gap-3 border-t border-white/15 pt-4 text-center font-mono text-xs">
                <div>
                  <div className="font-bold text-[#9DF01B]">IEC 61439</div>
                  <div className="text-slate-300">MCC Standards</div>
                </div>
                <div>
                  <div className="font-bold text-[#9DF01B]">CAD + BoQ</div>
                  <div className="text-slate-300">Full Bid Pack</div>
                </div>
                <div>
                  <div className="font-bold text-[#9DF01B]">QA / QC</div>
                  <div className="text-slate-300">Site Supervision</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#193829]">
              De-Risking Capital Projects
            </div>
            <h2 className="font-heading text-3xl font-extrabold text-[#16201B]">
              Technical Rigor Before Procurement Begins
            </h2>
            <p className="text-sm leading-relaxed text-[#5B6560]">
              Cost overruns and premature equipment failure almost always trace back to underspecified tenders or unverified vendor submittals. Our consultancy division equips project owners, NGOs, and government offices with airtight engineering documentation and objective oversight.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F5] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CONSULTANCY_SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition-shadow hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#193829] text-[#9DF01B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading mt-4 text-xl font-bold text-[#16201B]">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6560]">
                    {srv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection title="Need BoQ, Tender Docs or Site Supervision?" />
    </div>
  );
}
