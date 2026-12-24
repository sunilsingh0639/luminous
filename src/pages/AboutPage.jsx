import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { BUSINESS } from '../config/business';
import { PRODUCT_IMAGES } from '../config/productImages';
import { Target, Eye, Heart, Zap, Battery, Sun, Droplets, Shield } from 'lucide-react';

const PRODUCTS_OFFERED = [
  { icon: Zap, label: 'Inverters', desc: 'Home and commercial power backup inverters.' },
  { icon: Battery, label: 'Batteries', desc: 'Tubular and flat plate inverter batteries.' },
  { icon: Shield, label: 'UPS Systems', desc: 'Uninterruptible power supply for computers.' },
  { icon: Sun, label: 'Solar Inverters', desc: 'Solar inverters for rooftop systems.' },
  { icon: Sun, label: 'Solar Panels', desc: 'Residential and commercial solar panels.' },
  { icon: Zap, label: 'CVT', desc: 'Constant voltage transformers for appliance protection.' },
  { icon: Droplets, label: 'RO & UV Purifiers', desc: 'Clean drinking water solutions.' },
];

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us | {BUSINESS.name}</title>
        <meta name="description" content={`Learn about ${BUSINESS.name} — a Jaipur-based inverter, battery, UPS, solar energy and water purifier sales and service business.`} />
      </Helmet>

      <div>
        <div style={{ background: 'linear-gradient(135deg, #102343, #17479E)' }} className="page-banner">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
              About Us
            </motion.h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">Your trusted power solutions partner in Jaipur.</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Who We Are */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-[#80BC41] font-semibold text-sm uppercase tracking-wider">Who We Are</span>
              <h2 className="text-3xl font-extrabold text-[#102343] mt-2 mb-4">
                Powering Homes &amp; Businesses in <span className="gradient-text">Jaipur.</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {BUSINESS.name} is a Jaipur-based sales and service business specialising in inverters, batteries, UPS systems, solar energy products and water purifiers. We are located at C-Scheme, Jaipur and serve customers across the city and surrounding areas.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                We stock and sell Luminous inverters, batteries, solar inverters and solar panels, along with UPS systems, CVT and RO/UV water purifiers. Our team can assist with product selection, installation enquiries, repair and after-sales support.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Contact us to discuss your power backup or solar requirements and we will help you find the right solution.
              </p>
              <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">GSTIN</p>
                <p className="text-[#102343] font-semibold">{BUSINESS.gstin}</p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="about-page-image">
              <img src={PRODUCT_IMAGES.solarRooftops} alt="Rooftop solar installations" loading="lazy" />
              <div>
                <h3>{BUSINESS.name}</h3>
                <p>{BUSINESS.tagline}</p>
              </div>
            </motion.div>
          </div>

          {/* Products We Offer */}
          <div className="mb-16">
            <div className="text-center mb-10">
              <span className="eyebrow">What We Offer</span>
              <h2 className="section-title">Products &amp; <span className="gradient-text">Services</span></h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {PRODUCTS_OFFERED.map((item, i) => (
                <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-[#102343] text-sm mb-1">{item.label}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mission, Vision, Values */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Target, title: 'Our Mission', desc: 'To provide reliable, affordable and high-quality power backup and solar solutions that keep homes and businesses running without interruption.', color: 'from-blue-500 to-blue-700' },
              { icon: Eye, title: 'Our Vision', desc: 'To be the most trusted power solutions provider in Jaipur, known for quality products, expert service and customer satisfaction.', color: 'from-green-500 to-green-700' },
              { icon: Heart, title: 'Our Values', desc: 'Integrity, quality, customer-first approach and commitment to delivering the best power solutions at competitive prices.', color: 'from-purple-500 to-purple-700' },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4`}>
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-[#102343] text-lg mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
