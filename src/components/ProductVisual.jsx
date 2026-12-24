import { useState } from 'react';

function FallbackImage({ name, className = '' }) {
  return (
    <div className={`product-image-unavailable ${className}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, background: '#f4f7fa', color: '#8a9ab5', fontSize: 11 }}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/>
      </svg>
      <span style={{ textAlign: 'center', padding: '0 8px' }}>{name}</span>
    </div>
  );
}

function PartImage({ src, alt }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) return <FallbackImage name={alt} />;
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}

export default function ProductVisual({ product, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (product.parts?.length) {
    return (
      <div className={`product-visual-combo ${className}`}>
        {product.parts.map((part, index) => (
          <div className="product-visual-part" key={part.label}>
            <PartImage src={part.image} alt={part.label} />
            {index === 0 && <span aria-hidden="true">+</span>}
          </div>
        ))}
      </div>
    );
  }

  if (failed || !product.image) return <FallbackImage name={product.name} className={className} />;
  return <img className={className} src={product.image} alt={product.name} loading="lazy" onError={() => setFailed(true)} />;
}
