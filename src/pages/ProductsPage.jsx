import { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS, CATEGORIES, BUSINESS } from '../config/business';
import ProductCard from '../components/ProductCard';

const ALL_PRODUCTS = [
  ...PRODUCTS.inverters,
  ...PRODUCTS.batteries,
  ...PRODUCTS.solarInverters,
  ...PRODUCTS.solarBatteries,
  ...PRODUCTS.solarPanels,
  ...PRODUCTS.combos,
];

const TYPE_MAP = {
  inverters: PRODUCTS.inverters,
  batteries: PRODUCTS.batteries,
  'solar-inverters': PRODUCTS.solarInverters,
  'solar-batteries': PRODUCTS.solarBatteries,
  combos: PRODUCTS.combos,
  'solar-panels': PRODUCTS.solarPanels,
};

export default function ProductsPage() {
  const { category } = useParams();
  const [search, setSearch] = useState('');
  const [typeState, setTypeState] = useState(() => ({ category, value: category || 'all' }));
  const activeType = typeState.category === category ? typeState.value : category || 'all';
  const setActiveType = (value) => setTypeState({ category, value });

  const products = useMemo(() => {
    let list = activeType === 'all' ? ALL_PRODUCTS : (TYPE_MAP[activeType] || ALL_PRODUCTS);
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || (p.model && p.model.toLowerCase().includes(search.toLowerCase())));
    return list;
  }, [activeType, search]);

  const catLabel = CATEGORIES.find(c => c.id === activeType)?.label || 'All Products';

  return (
    <>
      <Helmet>
        <title>{catLabel} | {BUSINESS.name}</title>
        <meta name="description" content={`Browse ${catLabel} from Luminous and ask us to confirm current availability, prices and manufacturer warranty.`} />
      </Helmet>

      {/* Hero */}
      <div className="page-banner" style={{ background: 'linear-gradient(135deg, #102343, #17479E)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            {catLabel}
          </motion.h1>
          <p className="text-white/70">Explore Luminous products and ask us to confirm current availability, prices and warranty.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#17479E] bg-white"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <SlidersHorizontal className="w-4 h-4 text-gray-400 shrink-0" />
            {[{ id: 'all', label: 'All' }, ...CATEGORIES].map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveType(cat.id)}
                className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeType === cat.id ? 'text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-[#17479E]'}`}
                style={activeType === cat.id ? { background: 'linear-gradient(135deg, #17479E, #006B43)' } : {}}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20 text-gray-400">No products found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        )}
      </div>
    </>
  );
}
