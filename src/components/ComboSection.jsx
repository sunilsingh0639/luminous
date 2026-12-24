import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PRODUCTS } from '../config/business';
import { MessageCircle, Phone, CheckCircle } from 'lucide-react';
import { BUSINESS } from '../config/business';

export default function ComboSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#80BC41] font-semibold text-sm uppercase tracking-wider">Combo Packages</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102343] mt-2 mb-4">
            Ready-to-Use <span className="gradient-text">Power Backup Combos</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">Complete inverter + battery combo packages for instant power backup — just install and go.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.combos.map((combo, i) => {
            const waMsg = `Hello, I am interested in the ${combo.name} combo package. Please provide more details and pricing.`;
            const waUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(waMsg)}`;
            return (
              <motion.div
                key={combo.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="rounded-2xl overflow-hidden card-shadow group"
                style={{ background: 'linear-gradient(135deg, #102343, #17479E)' }}
              >
                {/* Icon area */}
                <div className="p-6 flex items-center justify-center h-36">
                  <div className="flex gap-3 items-center">
                    <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center text-3xl">⚡</div>
                    <span className="text-white/60 text-2xl">+</span>
                    <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center text-3xl">🔋</div>
                  </div>
                </div>

                <div className="bg-white p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-[#102343] text-base mb-1">{combo.name}</h3>
                  <p className="text-xs text-gray-500 mb-1">{combo.inverter} + {combo.battery}</p>
                  <span className="inline-block bg-blue-50 text-[#17479E] text-xs font-medium px-2 py-0.5 rounded-full mb-3 w-fit">{combo.capacity}</span>

                  <ul className="space-y-1 mb-4">
                    {combo.specs.map((spec, j) => (
                      <li key={j} className="flex items-center gap-1.5 text-xs text-gray-600">
                        <CheckCircle className="w-3.5 h-3.5 text-[#80BC41] shrink-0" /> {spec}
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs text-gray-400 mb-3">Warranty: {combo.warranty}</p>

                  <div className="flex gap-2 mt-auto">
                    <a href={waUrl} target="_blank" rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-medium text-white"
                      style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
                      <MessageCircle className="w-3.5 h-3.5" /> Enquire
                    </a>
                    <a href={`tel:${BUSINESS.phone}`}
                      className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-medium text-white"
                      style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
                      <Phone className="w-3.5 h-3.5" /> Call
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
