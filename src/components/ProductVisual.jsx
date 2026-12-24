import { useState } from 'react';

export default function ProductVisual({ product, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (product.parts?.length) {
    return (
      <div className={`product-visual-combo ${className}`}>
        {product.parts.map((part, index) => (
          <div className="product-visual-part" key={part.label}>
            <img src={part.image} alt={part.label} loading="lazy" />
            {index === 0 && <span aria-hidden="true">+</span>}
          </div>
        ))}
      </div>
    );
  }

  if (failed || !product.image) return <div className={`product-image-unavailable ${className}`}>Product image unavailable</div>;
  return <img className={className} src={product.image} alt={product.name} loading="lazy" onError={() => setFailed(true)} />;
}
