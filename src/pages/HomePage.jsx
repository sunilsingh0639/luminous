import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import FeaturedProducts from '../components/FeaturedProducts';
import ComboSection from '../components/ComboSection';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sun, Home, Building2, Store } from 'lucide-react';
import { BUSINESS } from '../config/business';

const SOLUTIONS = [
  { icon: Home, title: 'Residential Backup', desc: 'Keep your home powered during outages with reliable inverter and battery solutions.', color: 'from-blue-500 to-blue-700' },
  { icon: Building2, title: 'Commercial Backup', desc: 'Uninterrupted power for offices, factories and commercial establishments.', color: 'from-green-500 to-green-700' },
  { icon: Store, title: 'Shop & Office', desc: 'Compact and efficient power backup for shops, clinics and small offices.', color: 'from-purple-500 to-purple-700' },
  { icon: Sun, title: 'Solar Solutions', desc: 'Reduce electricity bills with solar panels, inverters and battery systems.', color: 'from-yellow-500 to-orange-600' },
];

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>{BUSINESS.name} | Inverter, Battery & Solar Solutions</title>
        <meta name="description" content="Authorized Luminous dealer for inverters, batteries, solar inverters and solar panels. Professional installation and repair services." />
      </Helmet>

      <Hero />
      <CategorySection />
      <FeaturedProducts />

      {/* Solutions Section */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #102343 0%, #17479E 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="text-[#80BC41] font-semibold text-sm uppercase tracking-wider">Power Solutions</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4">Solutions for Every Need</h2>
            <p className="text-white/70 max-w-xl mx-auto">From homes to commercial spaces — we have the right power backup and solar solution for you.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {SOLUTIONS.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }} className="glass rounded-2xl p-6 text-center">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mx-auto mb-4`}>
                  <s.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-white mb-2">{s.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold bg-[#80BC41] text-white hover:bg-[#6aa832] transition-all shadow-lg">
              Request Expert Consultation
            </Link>
          </div>
        </div>
      </section>

      <ComboSection />
      <ServicesSection />
      <WhyChooseUs />
    </>
  );
}
