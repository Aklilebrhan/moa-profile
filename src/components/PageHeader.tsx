interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-[#F4F6F5]">
      <div className="hero-dots pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="inline-flex items-center gap-2.5">
          <span className="inline-flex items-center">
            <span className="h-3.5 w-3.5 rounded-full bg-[#9DF01B]" />
            <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-[#193829]" />
          </span>
          <span className="text-xs font-semibold tracking-wide text-[#193829]">
            {eyebrow}
          </span>
        </div>

        <h1 className="font-heading mt-3 text-3xl font-extrabold tracking-tight text-[#16201B] sm:text-4xl md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5B6560]">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
