import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS, PRODUCTS } from '../config/business';
import { PRODUCT_IMAGES } from '../config/productImages';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import FeaturedProducts from '../components/FeaturedProducts';
import ComboSection from '../components/ComboSection';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUs from '../components/WhyChooseUs';

const GALLERY_PREVIEW = [
  { title: 'Home inverter', image: PRODUCTS.inverters[0].image, alt: PRODUCTS.inverters[0].name },
  { title: 'Tubular battery', image: PRODUCTS.batteries[0].image, alt: PRODUCTS.batteries[0].name },
  { title: 'Solar inverter', image: PRODUCTS.solarInverters[0].image, alt: PRODUCTS.solarInverters[0].name },
  { title: 'Solar panels', image: PRODUCT_IMAGES.solarRooftops, alt: 'Homes with rooftop solar panels' },
];

function AboutPreview() {
  return (
    <section className="section-space about-preview">
      <div className="site-container about-preview-grid">
        <motion.div className="about-preview-copy" initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <span className="eyebrow">Powering everyday life</span>
          <h2 className="section-title">Your local partner for <span className="gradient-text">Luminous power solutions.</span></h2>
          <p>At {BUSINESS.name}, we help homes and businesses in Jaipur explore inverter, battery, UPS, solar and water purifier products, with sales and service support from one team.</p>
          <ul className="about-check-list">
            <li><Check size={16} /> Product guidance for your requirements</li>
            <li><Check size={16} /> Inverter, battery, UPS and solar options</li>
            <li><Check size={16} /> Service and installation enquiries</li>
          </ul>
          <Link to="/about" className="text-link">Get to know us <ArrowRight size={16} /></Link>
        </motion.div>
        <motion.div className="about-preview-image" initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
          <img src={PRODUCT_IMAGES.solarRooftops} alt="Rooftop solar installations in a residential neighborhood" loading="lazy" />
          <div className="about-image-note"><MapPin size={16} /> <span>Local sales and service support</span></div>
        </motion.div>
      </div>
    </section>
  );
}

function SolarPreview() {
  return (
    <section className="solar-preview" id="solar-solutions">
      <div className="site-container solar-preview-grid">
        <motion.div className="solar-preview-image" initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <img src={PRODUCT_IMAGES.solarRooftops} alt="Residential rooftop solar panels" loading="lazy" />
          <span className="solar-image-label">Make room for solar</span>
        </motion.div>
        <motion.div className="solar-preview-copy" initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <span className="eyebrow">Solar, thoughtfully planned</span>
          <h2 className="section-title">Bring sunshine into your <span className="gradient-text">power plan.</span></h2>
          <p>Explore panels, solar inverters and batteries, then talk with our team about a system that fits your property and energy goals.</p>
          <div className="solar-preview-products">
            <img src={PRODUCTS.solarPanels[0].image} alt={PRODUCTS.solarPanels[0].name} loading="lazy" />
            <img src={PRODUCTS.solarInverters[0].image} alt={PRODUCTS.solarInverters[0].name} loading="lazy" />
            <img src={PRODUCTS.solarBatteries[0].image} alt={PRODUCTS.solarBatteries[0].name} loading="lazy" />
          </div>
          <Link to="/products/solar-panels" className="button button-primary">Explore solar products <ArrowRight size={17} /></Link>
        </motion.div>
      </div>
    </section>
  );
}

function GalleryPreview() {
  return (
    <section className="section-space gallery-preview">
      <div className="site-container">
        <div className="gallery-preview-heading">
          <div><span className="eyebrow">Product gallery</span><h2 className="section-title">A closer look at <span className="gradient-text">the range.</span></h2></div>
          <Link to="/gallery" className="text-link">View gallery <ArrowUpRight size={16} /></Link>
        </div>
        <div className="gallery-preview-grid">
          {GALLERY_PREVIEW.map((item, index) => (
            <motion.div key={item.title} className={`gallery-preview-item gallery-preview-item-${index + 1}`} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }}>
              <img src={item.image} alt={item.alt} loading="lazy" />
              <span>{item.title}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactCallout() {
  return (
    <section className="contact-callout">
      <div className="site-container contact-callout-inner">
        <div><span className="eyebrow">Let’s find your solution</span><h2>Need help choosing a system?</h2><p>Tell us what you need and we’ll help you take the next step.</p></div>
        <div className="contact-callout-actions">
          <Link to="/contact" className="button button-white">Request a Quote <ArrowUpRight size={16} /></Link>
          <a href={`tel:${BUSINESS.phonePlain}`} className="callout-phone"><Phone size={16} /> {BUSINESS.phone}</a>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>{BUSINESS.name} | Inverter, Battery &amp; Solar Solutions</title>
        <meta name="description" content="Explore Luminous inverters, batteries and solar solutions, with sales and service support for your home and business." />
      </Helmet>

      <Hero />
      <CategorySection />
      <FeaturedProducts />
      <ComboSection />
      <AboutPreview />
      <ServicesSection />
      <SolarPreview />
      <WhyChooseUs />
      <GalleryPreview />
      <ContactCallout />
    </>
  );
}
