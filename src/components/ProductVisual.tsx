import type { Product } from '../lib/types';

interface Props {
  product: Pick<Product, 'name' | 'short_code' | 'vertical' | 'image_url'>;
  size?: 'card' | 'hero';
}

/**
 * Product image, or a branded illustration (formula on navy with the logo's
 * gold swoosh) when no photo has been uploaded yet.
 */
export default function ProductVisual({ product, size = 'card' }: Props) {
  if (product.image_url) {
    return (
      <div className={`product-visual product-visual-${size} has-image`}>
        <img src={product.image_url} alt={product.name} loading={size === 'card' ? 'lazy' : 'eager'} />
      </div>
    );
  }

  const isMineral = product.vertical === 'industrial-minerals';
  const code = product.short_code || product.name.slice(0, 3).toUpperCase();
  const long = code.length > 5;

  return (
    <div className={`product-visual product-visual-${size} is-illustrated ${isMineral ? 'is-mineral' : 'is-chemical'}`} role="img" aria-label={product.name}>
      <svg className="pv-pattern" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {isMineral ? (
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M290 40 340 90 320 170 250 190 210 120Z" />
            <path d="M290 40 270 120 210 120M270 120 320 170M270 120 250 190M270 120 340 90" />
            <path d="M60 210 100 190 130 230 100 270 55 255Z" opacity=".6" />
            <path d="M100 190 95 235 130 230M95 235 100 270M95 235 55 255M95 235 60 210" opacity=".6" />
          </g>
        ) : (
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M300 50l35 20v40l-35 20-35-20V70Z" />
            <path d="M335 110l35 20v40l-35 20-35-20v-40" />
            <path d="M265 110v40l35 20" />
            <path d="M370 130l20-12M335 190v24M265 70l-20-12" />
            <path d="M80 200l26 15v30l-26 15-26-15v-30Z" opacity=".6" />
            <circle cx="300" cy="50" r="3" fill="currentColor" />
            <circle cx="335" cy="190" r="3" fill="currentColor" />
          </g>
        )}
        <path className="pv-swoosh-navy" d="M-20 250 C 120 300, 330 250, 430 150" fill="none" strokeWidth="10" />
        <path className="pv-swoosh-gold" d="M-20 236 C 120 282, 320 238, 420 140" fill="none" strokeWidth="3" />
      </svg>
      <div className="pv-content">
        <span className={`pv-code${long ? ' is-long' : ''}`}>{code}</span>
        <span className="pv-label">{isMineral ? 'Industrial Minerals' : 'Construction Chemicals'}</span>
      </div>
    </div>
  );
}
