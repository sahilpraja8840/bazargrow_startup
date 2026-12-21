interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function PageHeader({ kicker, title, description, children }: PageHeaderProps) {
  return (
    <section className="bg-[#F7F8FA] border-b border-[#E4E7EC]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-16 sm:py-22">
        <p className="text-[13px] font-semibold text-[#C96F00] mb-4">
          {kicker}
        </p>
        <h1 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold tracking-[-0.025em] leading-[1.12] text-[#10366B] max-w-3xl">
          {title}
        </h1>
        <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.68] text-[#687385] max-w-2xl">
          {description}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
