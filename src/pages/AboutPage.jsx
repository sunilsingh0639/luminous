import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { BUSINESS } from '../config/business';
import { Target, Eye, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us | {BUSINESS.name}</title>
        <meta name="description" content={`Learn about ${BUSINESS.name} — your trusted Luminous dealer and service center.`} />
      </Helmet>

      <div className="pt-20">
        {/* Hero */}
        <div style={{ background: 'linear-gradient(135deg, #102343, #17479E)' }} className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
              About Us
            </motion.h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">Your trusted partner for reliable power backup and solar energy solutions.</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-[#80BC41] font-semibold text-sm uppercase tracking-wider">Who We Are</span>
              <h2 className="text-3xl font-extrabold text-[#102343] mt-2 mb-4">
                Powering Homes & Businesses <span className="gradient-text">Since Years</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {BUSINESS.name} is a dedicated dealer and service center for Luminous power products. We specialize in inverters, batteries, solar inverters, solar panels and complete power backup solutions for residential and commercial customers.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our team of certified technicians provides professional installation, repair and maintenance services. We are committed to delivering quality products and exceptional after-sales support.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Located at {BUSINESS.address}, we serve customers across the region with genuine Luminous products backed by manufacturer warranty.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="rounded-2xl overflow-hidden card-shadow"
              style={{ background: 'linear-gradient(135deg, #17479E20, #006B4320)', minHeight: '300px' }}
            >
              <div className="p-8 flex flex-col items-center justify-center h-full text-center gap-4">
                <div className="text-8xl">⚡</div>
                <h3 className="text-2xl font-bold text-[#102343]">{BUSINESS.name}</h3>
                <p className="text-[#17479E] font-medium">{BUSINESS.tagline}</p>
              </div>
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
