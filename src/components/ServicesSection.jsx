import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SERVICES } from '../config/business';
import { Zap, Battery, Settings, RefreshCw, Wrench, Sun, Shield, Home } from 'lucide-react';

const ICONS = { Zap, Battery, Settings, RefreshCw, Wrench, Sun, Shield, Home };

export default function ServicesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#80BC41] font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102343] mt-2 mb-4">
            Professional <span className="gradient-text">Power Services</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">Expert installation, repair and maintenance services for all Luminous products.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((svc, i) => {
            const Icon = ICONS[svc.icon] || Zap;
            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group bg-white rounded-2xl p-5 card-shadow border border-gray-100 hover:border-[#17479E]/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ background: 'linear-gradient(135deg, #17479E20, #006B4320)' }}>
                  <Icon className="w-6 h-6 text-[#17479E]" />
                </div>
                <h3 className="font-bold text-[#102343] mb-2">{svc.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{svc.description}</p>
                <Link
                  to="/services"
                  className="text-[#17479E] text-sm font-semibold hover:text-[#006B43] transition-colors"
                >
                  Book Service →
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white transition-all hover:scale-105 shadow-lg"
            style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}
          >
            View All Services
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
