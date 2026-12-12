import { Award, CheckCircle2, Download, ShieldCheck, Users } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';
import { COMPANY_INFO, LICENSES, TEAM_MEMBERS } from '../data/companyData';

export function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Company Profile"
        title="About Worku PLC"
        subtitle="Built on precision engineering, field-tested reliability, and integrated solar-water infrastructure delivery."
      />

      {/* Company Story & Mission */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#193829]">
              Our Story
            </div>
            <h2 className="font-heading mt-2 text-3xl font-extrabold text-[#16201B]">
              Bridging Energy, Water &amp; Electromechanical Systems
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#5B6560]">
              <p>
                {COMPANY_INFO.name} was established to solve a recurring challenge across industrial, institutional, and municipal projects: fragmented contractors who separate borehole drilling from pump engineering, and solar power design from electromechanical automation.
              </p>
              <p>
                By uniting hydrogeologists, mechanical &amp; electrical engineers, and certified solar PV specialists under one roof, we deliver single-point accountability—from initial feasibility and BoQ preparation to drilling, pump commissioning, and multi-year maintenance.
              </p>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-[#193829] p-6 text-white">
              <div className="text-xs font-bold uppercase tracking-wider text-[#9DF01B]">
                Our Mission
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                To engineer resilient, energy-efficient water and power systems that lower operating costs, eliminate unplanned downtime, and empower communities, industries, and public institutions.
              </p>
            </div>

            <div className="rounded-2xl bg-[#9DF01B] p-6 text-[#16201B]">
              <div className="text-xs font-bold uppercase tracking-wider text-[#193829]">
                Our Vision
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#16201B]/90">
                To be the region’s benchmark electromechanical and solar-water engineering partner, recognized for technical rigor, transparent documentation, and field excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Engineering Team */}
      <section className="bg-[#F4F6F5] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#193829] text-[#9DF01B]">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#193829]">
                Executive &amp; Technical Leadership
              </div>
              <h2 className="font-heading text-3xl font-extrabold text-[#16201B]">
                CEO &amp; Lead Engineer
              </h2>
            </div>
          </div>

          <div className="grid gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-[#16201B]">
                      {member.name}
                    </h3>
                    <div className="mt-0.5 text-xs font-semibold text-[#193829]">
                      {member.role}
                    </div>
                  </div>
                  <span className="rounded-full bg-[#9DF01B] px-3 py-1 font-mono text-[11px] font-bold text-[#16201B]">
                    ENG
                  </span>
                </div>
                <div className="mt-3 font-mono text-[11px] text-[#5B6560]">
                  {member.credentials}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#5B6560]">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licenses & Credentials */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#193829] text-[#9DF01B]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#193829]">
              Credentials &amp; Compliance
            </div>
            <h2 className="font-heading text-3xl font-extrabold text-[#16201B]">
              Licenses &amp; Credentials
            </h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {LICENSES.map((lic) => (
            <div
              key={lic.code}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-12 w-24 shrink-0 items-center justify-center rounded-xl bg-[#193829] px-2 text-center font-mono text-xs font-bold text-[#9DF01B]">
                {lic.code}
              </div>
              <div>
                <h3 className="text-base font-bold text-[#16201B]">{lic.title}</h3>
                <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[#193829]">
                  <Award className="h-3.5 w-3.5" />
                  {lic.issuer}
                </div>
                <p className="mt-2 text-sm text-[#5B6560]">{lic.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F4F6F5] px-6 py-4 text-xs text-[#16201B]">
          <div className="flex flex-wrap items-center gap-6">
            <span className="flex items-center gap-2 font-mono font-medium">
              <CheckCircle2 className="h-4 w-4 text-[#193829]" />
              Registration: {COMPANY_INFO.licenseNo}
            </span>
            <span className="flex items-center gap-2 font-mono font-medium">
              <CheckCircle2 className="h-4 w-4 text-[#193829]" />
              {COMPANY_INFO.contractorGrade}
            </span>
          </div>

          <a
            href="/documents/worku-plc-business-license.jpg"
            download="Worku-PLC-Business-License.jpg"
            className="inline-flex items-center gap-2 rounded-full bg-[#193829] px-5 py-2.5 text-xs font-bold text-[#9DF01B] shadow-sm transition-colors hover:bg-[#214634]"
          >
            <Download className="h-4 w-4" />
            Download Business Licence
          </a>
        </div>
      </section>

      <CTASection title="Work With a Licensed Engineering Partner" />
    </div>
  );
}
