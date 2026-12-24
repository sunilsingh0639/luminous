import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, ChevronRight } from 'lucide-react';
import { PRODUCTS, CATEGORIES, BUSINESS } from '../config/business';
import ProductCard from '../components/ProductCard';

const TYPE_MAP = {
  inverters: PRODUCTS.inverters,
  batteries: PRODUCTS.batteries,
  'solar-inverters': PRODUCTS.solarInverters,
  'solar-batteries': PRODUCTS.solarBatteries,
  combos: PRODUCTS.combos,
  'solar-panels': PRODUCTS.solarPanels,
  ups: PRODUCTS.ups,
  cvt: PRODUCTS.cvt,
  'water-purifiers': PRODUCTS.waterPurifiers,
};

const ALL_PRODUCTS = Object.values(TYPE_MAP).flat();

export default function ProductsPage() {
  const { category } = useParams();
  const [search, setSearch] = useState('');
  const [activeType, setActiveType] = useState(category || 'all');

  // Sync activeType when URL category changes
  const resolvedType = category || activeType;

  const products = useMemo(() => {
    let list = resolvedType === 'all' ? ALL_PRODUCTS : (TYPE_MAP[resolvedType] || ALL_PRODUCTS);
    if (search) list = list.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.model && p.model.toLowerCase().includes(search.toLowerCase()))
    );
    return list;
  }, [resolvedType, search]);

  const catInfo = CATEGORIES.find(c => c.id === resolvedType);
  const catLabel = catInfo?.label || 'All Products';
  const catDesc = catInfo?.description || 'Browse our complete range of power backup and solar products.';

  return (
    <>
      <Helmet>
        <title>{catLabel} | {BUSINESS.name}</title>
        <meta name="description" content={`Browse ${catLabel} at ${BUSINESS.name}, Jaipur. ${catDesc}`} />
      </Helmet>

      {/* Banner */}
      <div className="page-banner" style={{ background: 'linear-gradient(135deg, #102343, #17479E)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
          {/* Breadcrumb */}
          <nav className="flex items-center justify-center gap-1.5 text-white/50 text-xs mb-4" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link to="/products" className="hover:text-white transition-colors">Products</Link>
            {catInfo && (
              <>
                <ChevronRight size={12} />
                <span className="text-white/80">{catLabel}</span>
              </>
            )}
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            {catLabel}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-white/70 max-w-xl mx-auto">
            {catDesc}
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#17479E] bg-white text-sm"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 flex-1">
            <SlidersHorizontal className="w-4 h-4 text-gray-400 shrink-0" />
            <button
              onClick={() => setActiveType('all')}
              className={`shrink-0 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${resolvedType === 'all' ? 'text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-[#17479E]'}`}
              style={resolvedType === 'all' ? { background: 'linear-gradient(135deg, #17479E, #006B43)' } : {}}
            >
              All
            </button>
            {CATEGORIES.map(cat => (
              <Link
                key={cat.id}
                to={cat.path}
                className={`shrink-0 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${resolvedType === cat.id ? 'text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-[#17479E]'}`}
                style={resolvedType === cat.id ? { background: 'linear-gradient(135deg, #17479E, #006B43)' } : {}}
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Grid */}
        {products.length === 0 ? (
          <div className="text-center py-20 text-gray-400">No products found. Try a different search or category.</div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </>
  );
}
