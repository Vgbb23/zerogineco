import { BRAND } from '../config/product';

type BrandLogoProps = {
  className?: string;
  variant?: 'white' | 'dark';
  priority?: boolean;
};

export const BrandLogo = ({ className = 'h-9 md:h-10 w-auto', variant = 'white' }: BrandLogoProps) => (
  <span
    className={`inline-flex items-center font-display font-bold uppercase tracking-[0.18em] ${
      variant === 'white' ? 'text-white' : 'text-slate-900'
    } ${className}`}
    aria-label={BRAND.name}
  >
    ZERO<span className={variant === 'white' ? 'text-green-300' : 'text-green-600'}>GINECO</span>
  </span>
);
