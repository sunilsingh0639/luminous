import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Battery, Sun, BatteryCharging, Package, Grid2x2, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../config/business';

const ICONS = { Zap, Battery, Sun, BatteryCharging, Package, Grid: Grid2x2 };

const IMAGES = {
  inverters: 'https://www.luminousindia.com/media/catalog/product/z/e/zelio_1100_1.png',
  batteries: 'https://www.luminousindia.com/media/catalog/product/r/c/rc18000_1.png',
  'solar-inverters': 'https://www.luminousindia.com/media/catalog/product/n/x/nxg_1800_1.png',
  'solar-batteries': 'https://www.luminousindia.com/media/catalog/product/l/p/lptt12150h_1.png',
  combos: null,
  'solar-panels': 'https://www.luminousindia.com/media/catalog/product/s/o/solar_panel_100w.png',
};

export default function CategorySection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#80BC41] font-semibold text-sm uppercase tracking-wider">Our Product Range</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102343] mt-2 mb-4">
            Complete Power <span className="gradient-text">Backup Solutions</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">From home inverters to commercial solar systems — we have the right solution for every power need.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, i) => {
            const Icon = ICONS[cat.icon] || Zap;
            const img = IMAGES[cat.id];
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="group relative bg-white rounded-2xl overflow-hidden card-shadow border border-gray-100 hover:border-[#17479E]/30 transition-all duration-300"
              >
                {/* Gradient top bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${cat.color}`} />

                <div className="p-6">
                  {/* Image */}
                  <div className="h-40 flex items-center justify-center mb-4 rounded-xl bg-gradient-to-br from-blue-50 to-green-50 overflow-hidden">
                    {img ? (
                      <img
                        src={img}
                        alt={cat.label}
                        className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                        onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                      />
                    ) : null}
                    <div className={`${img ? 'hidden' : 'flex'} items-center justify-center w-full h-full`}>
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-3`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  <h3 className="font-bold text-[#102343] text-lg mb-2">{cat.label}</h3>
                  <p className="text-gray-500 text-sm mb-4 leading-relaxed">{cat.description}</p>

                  <Link
                    to={cat.path}
                    className="flex items-center gap-2 text-[#17479E] font-semibold text-sm group-hover:gap-3 transition-all"
                  >
                    Explore Products <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Hover gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
