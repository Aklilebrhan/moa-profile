import { Activity, GraduationCap, Settings, Wrench } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';

export function InstallationSupportPage() {
  return (
    <div>
      <PageHeader
        eyebrow="04 / Lifecycle Execution"
        title="Installation & Support"
        subtitle="Turnkey electromechanical installation, rigorous testing & commissioning, preventive maintenance, and hands-on operator training."
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              icon: Settings,
              tag: 'PHASE 01',
              title: 'Electromechanical Supply & Installation',
              points: [
                'Precision rigging, pump lowering, and flanged manifold assembly',
                'MCC switchgear, VFD/soft-starter panels, and earthing grids',
                'Solar PV mounting, DC/AC cabling, and surge protection',
                'Pressure-tested HDPE, galvanized, and stainless-steel piping',
              ],
            },
            {
              icon: Activity,
              tag: 'PHASE 02',
              title: 'Testing & Commissioning',
              points: [
                'Megger insulation resistance & earth-loop impedance tests',
                'Pump Q-H curve verification, amp-draw & pressure-relief checks',
                'Automated float, dry-run, and phase-failure interlock validation',
                'Signed as-built drawings and commissioning test certificates',
              ],
            },
            {
              icon: Wrench,
              tag: 'PHASE 03',
              title: 'Preventive & Corrective Maintenance',
              points: [
                'Scheduled quarterly/semi-annual SLA maintenance contracts',
                'Vibration, bearing, mechanical seal & impeller wear inspection',
                'Solar array cleaning, inverter firmware & thermal hotspot checks',
                'Rapid field mobilization for emergency pump or drive recovery',
              ],
            },
            {
              icon: GraduationCap,
              tag: 'PHASE 04',
              title: 'Capacity Building & Training',
              points: [
                'Hands-on site training for plant technicians & water-board operators',
                'Fault-code diagnostics for VFDs, solar MPPTs, and protection relays',
                'Standard Operating Procedures (SOPs) & daily logbook templates',
                'Spare-parts inventory planning for zero-downtime readiness',
              ],
            },
          ].map((block) => {
            const Icon = block.icon;
            return (
              <div key={block.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#9DF01B] px-3 py-0.5 font-mono text-xs font-bold text-[#16201B]">
                    {block.tag}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#193829] text-[#9DF01B]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <h2 className="font-heading mt-4 text-xl font-bold text-[#16201B]">
                  {block.title}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#5B6560]">
                  {block.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#193829]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <CTASection title="Book Commissioning or a Maintenance SLA" />
    </div>
  );
}
