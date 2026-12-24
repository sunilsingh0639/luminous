import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../config/business';
import ProductVisual from './ProductVisual';

export default function ProductCard({ product, index = 0 }) {
  const waMsg = `Hello, I am interested in ${product.name}${product.model ? ` (Model: ${product.model})` : ''}. Please share availability and latest pricing.`;
  const waUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(waMsg)}`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -35px 0px' }}
      transition={{ duration: 0.38, delay: Math.min(index * 0.06, 0.24) }}
      whileHover={{ y: -5 }}
      className="product-card group"
    >
      <Link to={`/products/${product.type}/${product.id}`} className="product-card-visual" aria-label={`View ${product.name}`}>
        <ProductVisual product={product} />
        {product.warranty && <span className="product-warranty"><CheckCircle size={13} /> {product.warranty}</span>}
        <span className="product-visual-arrow"><ArrowUpRight size={17} /></span>
      </Link>

      <div className="product-card-content">
        <div className="product-card-overline">{product.type?.replace('-', ' ')}</div>
        <h3><Link to={`/products/${product.type}/${product.id}`}>{product.name}</Link></h3>
        {product.model && <p className="product-model">Model: {product.model}</p>}
        {product.capacity && <span className="product-capacity">{product.capacity}</span>}
        {product.specs?.length > 0 && (
          <ul className="product-spec-list">
            {product.specs.slice(0, 2).map((spec) => <li key={spec}><span />{spec}</li>)}
          </ul>
        )}
        <div className="product-card-bottom">
          <span className="product-price-label">{product.price || 'Get Latest Price'}</span>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="product-enquire">
            <MessageCircle size={15} /> Enquire
          </a>
        </div>
      </div>
    </motion.article>
  );
}
