import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PRODUCTS } from '../config/business';
import ProductCard from './ProductCard';

const ALL = [
  ...PRODUCTS.inverters,
  ...PRODUCTS.batteries,
  ...PRODUCTS.solarInverters,
  ...PRODUCTS.solarPanels,
].slice(0, 6);

export default function FeaturedProducts() {
  return (
    <section className="py-20" style={{ background: 'linear-gradient(135deg, #F4F7FA 0%, #EBF0F8 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#80BC41] font-semibold text-sm uppercase tracking-wider">Featured Products</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102343] mt-2 mb-4">
            Popular <span className="gradient-text">Luminous Products</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">Explore our best-selling inverters, batteries and solar products with genuine warranty.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white transition-all hover:scale-105 shadow-lg"
            style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}
          >
            View All Products
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
