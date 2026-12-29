import { cn } from '../../utils/cn';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'signature-section-header mb-12 max-w-4xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <div
        className={cn(
          'mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent-cyan',
          align === 'center' && 'justify-center',
        )}
      >
        <span className="h-px w-8 bg-accent-cyan/70" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="signature-section-title">
        {title.split(" ").length > 1 ? <> {title.split(" ").slice(0, -1).join(" ")} <span>{title.split(" ").at(-1)}</span></> : title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
