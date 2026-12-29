import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'cyan' | 'blue' | 'indigo' | 'success' | 'warning' | 'error';
  className?: string;
}

const variantClasses: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'border-midnight-border bg-midnight-elevated/80 text-text-secondary',
  cyan: 'border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan',
  blue: 'border-accent-blue/35 bg-accent-blue/15 text-accent-cyan',
  indigo: 'border-accent-indigo/35 bg-accent-indigo/15 text-accent-cyan',
  success: 'border-status-success/35 bg-status-success/10 text-status-success',
  warning: 'border-status-warning/35 bg-status-warning/10 text-status-warning',
  error: 'border-status-error/35 bg-status-error/10 text-status-error',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-wide',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
