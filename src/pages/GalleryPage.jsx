import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { BUSINESS, PRODUCTS } from '../config/business';
import { PRODUCT_IMAGES } from '../config/productImages';

const GALLERY_ITEMS = [
  { id: 'inv-1', category: 'inverters', title: PRODUCTS.inverters[0].name, src: PRODUCTS.inverters[0].image },
  { id: 'bat-1', category: 'batteries', title: PRODUCTS.batteries[0].name, src: PRODUCTS.batteries[0].image },
  { id: 'sol-inv-1', category: 'solar', title: PRODUCTS.solarInverters[0].name, src: PRODUCTS.solarInverters[0].image },
  { id: 'panel-1', category: 'solar', title: PRODUCTS.solarPanels[0].name, src: PRODUCTS.solarPanels[0].image },
  { id: 'sol-bat-1', category: 'batteries', title: PRODUCTS.solarBatteries[0].name, src: PRODUCTS.solarBatteries[0].image },
  { id: 'solar-rooftops', category: 'solar', title: 'Residential rooftop solar panels', src: PRODUCT_IMAGES.solarRooftops },
];

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'inverters', label: 'Inverters' },
  { id: 'batteries', label: 'Batteries' },
  { id: 'solar', label: 'Solar' },
];

export default function GalleryPage() {
  const [active, setActive] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  const filtered = active === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(g => g.category === active);

  return (
    <>
      <Helmet>
        <title>Gallery | {BUSINESS.name}</title>
        <meta name="description" content="View our product gallery — inverters, batteries, solar panels and installations." />
      </Helmet>

      <div>
        <div style={{ background: 'linear-gradient(135deg, #102343, #17479E)' }} className="page-banner">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Gallery</motion.h1>
            <p className="text-white/70 text-lg">Explore our product range and installations.</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Filters */}
          <div className="flex gap-3 mb-8 flex-wrap">
            {FILTERS.map(f => (
              <button key={f.id} onClick={() => setActive(f.id)}
                className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${active === f.id ? 'text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-[#17479E]'}`}
                style={active === f.id ? { background: 'linear-gradient(135deg, #17479E, #006B43)' } : {}}>
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence>
              {filtered.map((item, i) => (
                <motion.div key={item.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.05 }} className="group relative bg-white rounded-2xl overflow-hidden card-shadow cursor-pointer aspect-square"
                  onClick={() => setLightbox(item)}>
                  <img src={item.src} alt={item.title} className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-[#102343]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <ZoomIn className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#102343] to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform">
                    <p className="text-white text-xs font-medium">{item.title}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
              className="relative max-w-lg w-full bg-white rounded-2xl overflow-hidden"
              onClick={e => e.stopPropagation()}>
              <button onClick={() => setLightbox(null)} className="absolute top-3 right-3 z-10 w-8 h-8 bg-[#102343] rounded-full flex items-center justify-center">
                <X className="w-4 h-4 text-white" />
              </button>
              <img src={lightbox.src} alt={lightbox.title} className="w-full h-72 object-contain p-6" />
              <div className="p-4 border-t border-gray-100">
                <p className="font-semibold text-[#102343]">{lightbox.title}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
