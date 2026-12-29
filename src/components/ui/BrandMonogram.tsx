import { cn } from '../../utils/cn';

interface BrandMonogramProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandMonogram({ className, size = 'md' }: BrandMonogramProps) {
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
      <rect width="64" height="64" rx="14" fill="#050914" />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="12"
        stroke="url(#msBrandGrad)"
        strokeWidth="2.5"
        strokeOpacity="0.85"
      />
      <path
        d="M14 44V20L24 34L34 20V44"
        stroke="#F1F5F9"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M50 24C50 21.5 47.5 20 44.5 20C41.2 20 39 21.8 39 24.4C39 27.2 41.5 28.1 44.6 29C47.9 29.9 50.5 31.1 50.5 34.4C50.5 37.8 47.6 40 43.9 40C40.5 40 38.2 38.3 37.5 35.8"
        stroke="#22D3EE"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="msBrandGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="0.55" stopColor="#22D3EE" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
      </defs>
    </svg>
  );
}
