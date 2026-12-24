import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Battery, Home, RefreshCw, Settings, Shield, Sun, Wrench, Zap } from 'lucide-react';
import { PRODUCTS, SERVICES } from '../config/business';
import { PRODUCT_IMAGES } from '../config/productImages';

const ICONS = { Zap, Battery, Settings, RefreshCw, Wrench, Sun, Shield, Home };

export default function ServicesSection() {
  return (
    <section className="section-space service-section" id="sales-and-services">
      <div className="site-container">
        <div className="service-intro">
          <motion.div initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="eyebrow">Here when you need us</span>
            <h2 className="section-title">From choosing a system to keeping it <span className="gradient-text">running smoothly.</span></h2>
            <p className="section-description">Talk with our team about product selection, installation, service and solar requirements.</p>
            <Link to="/services" className="button button-primary service-book-button">Book a Service <ArrowRight size={17} /></Link>
          </motion.div>
          <motion.div className="service-photo-grid" initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="service-rooftop-photo">
              <img src={PRODUCT_IMAGES.solarRooftops} alt="Rooftops with installed solar panels" loading="lazy" />
              <span>Solar solutions</span>
            </div>
            <div className="service-product-photo">
              <img src={PRODUCTS.inverters[0].image} alt={PRODUCTS.inverters[0].name} loading="lazy" />
              <span>Power backup</span>
            </div>
          </motion.div>
        </div>

        <div className="service-list">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon] || Zap;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.035 }}
                className="service-list-item"
              >
                <span className="service-list-icon"><Icon size={18} /></span>
                <div><h3>{service.title}</h3><p>{service.description}</p></div>
                <Link to="/services" aria-label={`Book ${service.title}`}><ArrowRight size={17} /></Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
