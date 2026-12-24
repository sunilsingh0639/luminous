import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { BUSINESS } from '../config/business';
import { PRODUCT_IMAGES } from '../config/productImages';
import { Target, Eye, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us | {BUSINESS.name}</title>
        <meta name="description" content={`Learn about ${BUSINESS.name} — your trusted Luminous dealer and service center.`} />
      </Helmet>

      <div>
        {/* Hero */}
        <div style={{ background: 'linear-gradient(135deg, #102343, #17479E)' }} className="page-banner">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
              About Us
            </motion.h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">A friendly starting point for inverter, battery and solar solutions.</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-[#80BC41] font-semibold text-sm uppercase tracking-wider">Who We Are</span>
              <h2 className="text-3xl font-extrabold text-[#102343] mt-2 mb-4">
                Powering Homes &amp; Businesses with <span className="gradient-text">better energy choices.</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {BUSINESS.name} is a Luminous power products sales and service business. We help customers explore inverters, batteries, solar products and power backup options for homes and businesses.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our team can help with product enquiries, installation needs, repair and maintenance requests, and after-sales support.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We’re here to make it easier to compare options, ask questions and plan the right next step for your power needs.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="about-page-image">
              <img src={PRODUCT_IMAGES.solarRooftops} alt="Residential rooftops with Luminous solar panels" loading="lazy" />
              <div><h3>{BUSINESS.name}</h3><p>{BUSINESS.tagline}</p></div>
            </motion.div>
          </div>

          {/* Mission, Vision, Values */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Target, title: 'Our Mission', desc: 'To provide reliable, affordable and high-quality power backup solutions that keep homes and businesses running without interruption.', color: 'from-blue-500 to-blue-700' },
              { icon: Eye, title: 'Our Vision', desc: 'To be the most trusted power solutions provider in the region, known for quality products, expert service and customer satisfaction.', color: 'from-green-500 to-green-700' },
              { icon: Heart, title: 'Our Values', desc: 'Integrity, quality, customer-first approach and commitment to delivering the best power solutions at competitive prices.', color: 'from-purple-500 to-purple-700' },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 card-shadow text-center">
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
