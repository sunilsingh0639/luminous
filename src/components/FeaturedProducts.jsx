import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../config/business';
import ProductCard from './ProductCard';

const ALL_PRODUCTS = [
  ...PRODUCTS.inverters,
  ...PRODUCTS.batteries,
  ...PRODUCTS.solarInverters,
  ...PRODUCTS.solarBatteries,
  ...PRODUCTS.solarPanels,
  ...PRODUCTS.ups,
  ...PRODUCTS.cvt,
  ...PRODUCTS.waterPurifiers,
];

const CATEGORY_PRODUCTS = {
  inverters: PRODUCTS.inverters,
  batteries: PRODUCTS.batteries,
  'solar-inverters': PRODUCTS.solarInverters,
  'solar-batteries': PRODUCTS.solarBatteries,
  'solar-panels': PRODUCTS.solarPanels,
  ups: PRODUCTS.ups,
  cvt: PRODUCTS.cvt,
  'water-purifiers': PRODUCTS.waterPurifiers,
};

export default function FeaturedProducts() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');

  const filteredProducts = useMemo(() => {
    const source = activeCategory === 'all' ? ALL_PRODUCTS : (CATEGORY_PRODUCTS[activeCategory] || []);
    const query = search.trim().toLowerCase();
    return query ? source.filter((p) => `${p.name} ${p.model || ''}`.toLowerCase().includes(query)) : source;
  }, [activeCategory, search]);

  return (
    <section className="section-space featured-section" id="featured-products">
      <div className="site-container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-heading featured-heading">
          <div>
            <span className="eyebrow">Selected products</span>
            <h2 className="section-title">Power that fits <span className="gradient-text">your plans</span></h2>
            <p className="section-description">Browse our product range. Ask us to confirm current availability and pricing.</p>
          </div>
          <label className="product-search">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Search featured products</span>
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products" />
          </label>
        </motion.div>

        <div className="product-filter-row" aria-label="Filter products by category">
          <button type="button" className={`filter-chip ${activeCategory === 'all' ? 'selected' : ''}`} onClick={() => setActiveCategory('all')}>All products</button>
          {CATEGORIES.filter((c) => c.id !== 'combos').map((cat) => (
            <button type="button" key={cat.id} className={`filter-chip ${activeCategory === cat.id ? 'selected' : ''}`} onClick={() => setActiveCategory(cat.id)}>
              {cat.label}
            </button>
          ))}
        </div>

        {filteredProducts.length ? (
          <motion.div layout className="product-grid">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="empty-products">No products match "{search}". Try a different search.</div>
        )}

        <div className="section-bottom-action">
          <Link to="/products" className="button button-outline-dark">Browse all product categories <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
