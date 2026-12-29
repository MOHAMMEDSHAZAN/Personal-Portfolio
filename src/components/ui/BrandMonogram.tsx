import { useId } from 'react';
import { cn } from '../../utils/cn';

interface BrandMonogramProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandMonogram({ className, size = 'md' }: BrandMonogramProps) {
  const gradientId = useId();
  const sizeClass = {
    sm: 'h-8 w-8',
    md: 'h-9 w-9',
    lg: 'h-20 w-20',
  }[size];

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={cn(sizeClass, className)}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="hsl(calc(var(--theme-hue) + 0.2deg) calc(60.0% * var(--theme-chroma)) 4.9%)" />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="12"
        stroke={`url(#${gradientId})`}
        strokeWidth="2.5"
        strokeOpacity="0.85"
      />
      <path
        d="M14 44V20L24 34L34 20V44"
        stroke="hsl(calc(var(--theme-hue) + 0.6deg) calc(40.0% * var(--theme-chroma)) 96.1%)"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M50 24C50 21.5 47.5 20 44.5 20C41.2 20 39 21.8 39 24.4C39 27.2 41.5 28.1 44.6 29C47.9 29.9 50.5 31.1 50.5 34.4C50.5 37.8 47.6 40 43.9 40C40.5 40 38.2 38.3 37.5 35.8"
        stroke="hsl(calc(var(--theme-hue) - 1.3deg) calc(85.7% * var(--theme-chroma)) 53.3%)"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="hsl(calc(var(--theme-hue) + 0.4deg) calc(83.2% * var(--theme-chroma)) 53.3%)" />
          <stop offset="0.55" stopColor="hsl(calc(var(--theme-hue) - 1.3deg) calc(85.7% * var(--theme-chroma)) 53.3%)" />
          <stop offset="1" stopColor="hsl(calc(var(--theme-hue) + 1.2deg) calc(83.5% * var(--theme-chroma)) 66.7%)" />
        </linearGradient>
      </defs>
    </svg>
  );
}
