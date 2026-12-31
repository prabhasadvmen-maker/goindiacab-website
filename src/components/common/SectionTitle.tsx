import clsx from "clsx";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionTitle({ title, subtitle, centered = true, className }: SectionTitleProps) {
  return (
    <div className={clsx("mb-12", centered ? "text-center" : "text-left", className)}>
      <h2 className="text-2xl md:text-[26px] font-semibold text-dark mb-4 tracking-tight">{title}</h2>
      {subtitle && (
        <p className="text-gray-text font-medium max-w-2xl text-lg" style={{ marginLeft: centered ? 'auto' : '0', marginRight: centered ? 'auto' : '0' }}>
          {subtitle}
        </p>
      )}
      {centered && (
        <div className="w-16 h-1 bg-accent-bright mx-auto mt-6 rounded-full"></div>
      )}
      {!centered && (
        <div className="w-16 h-1 bg-accent-bright mt-6 rounded-full"></div>
      )}
    </div>
  );
}
