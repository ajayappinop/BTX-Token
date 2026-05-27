import { BRAND_NAME } from '../config/brand';

/** Logo-adjacent BITXON text — single color to match the logo ring */
export function BrandWordmark({ className = 'font-bold text-t-heading' }) {
  return <span className={className}>{BRAND_NAME}</span>;
}

export default BrandWordmark;
