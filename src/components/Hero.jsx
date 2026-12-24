import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Check, ChevronLeft, ChevronRight, Sun, Zap } from 'lucide-react';
import { PRODUCT_IMAGES } from '../config/productImages';

const SLIDES = [
  {
    label: 'Home power backup',
    detail: 'Inverter + battery',
    image: PRODUCT_IMAGES.zelio1100,
    alt: 'Luminous Zelio+ 1100 home inverter',
    companion: PRODUCT_IMAGES.redCharge18000,
    companionAlt: 'Luminous Red Charge RC 18000 battery',
    accent: 'blue',
  },
  {
    label: 'Solar energy',
    detail: 'Solar inverter + panel',
    image: PRODUCT_IMAGES.nxg1150e,
    alt: 'Luminous Solar Inverter NXG 1150e',
    companion: PRODUCT_IMAGES.solarPanel615,
    companionAlt: 'Luminous LUM 615TG132 solar panel',
    accent: 'green',
  },
  {
    label: 'Long-lasting backup',
    detail: 'Batteries for your needs',
    image: PRODUCT_IMAGES.redCharge18000,
    alt: 'Luminous Red Charge RC 18000 tall tubular battery',
    companion: PRODUCT_IMAGES.solarBatteryLptt12150l,
    companionAlt: 'Luminous solar battery LPTT 12150L',
    accent: 'navy',
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const reduceMotion = useReducedMotion();
  const slide = SLIDES[activeSlide];

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const moveSlide = (direction) => {
    setActiveSlide((current) => (current + direction + SLIDES.length) % SLIDES.length);
  };

  return (
    <section className={`hero-section hero-accent-${slide.accent}`}>
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="hero-grid-pattern" aria-hidden="true" />

      <div className="site-container hero-layout">
        <div className="hero-copy">
          <motion.div className="hero-kicker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <span className="kicker-icon"><Zap size={14} fill="currentColor" /></span>
            SMART ENERGY SOLUTIONS
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.58, delay: 0.08 }}>
            Uninterrupted Power.<br />
            <span className="hero-highlight">Unlimited Possibilities.</span>
          </motion.h1>
          <motion.p className="hero-description" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.18 }}>
            Discover Luminous inverters, batteries and solar solutions, with sales and service support for your home and business.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.26 }}>
            <Link to="/products" className="button button-primary">Explore Products <ArrowRight size={17} /></Link>
            <Link to="/services" className="button button-outline">Book a Service <ArrowRight size={17} /></Link>
          </motion.div>

          <motion.div className="hero-points" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.42 }}>
            <span><Check size={15} /> Product guidance</span>
            <span><Check size={15} /> Sales &amp; service</span>
            <span><Check size={15} /> Solar solutions</span>
          </motion.div>
          <a className="hero-scroll-link" href="#product-categories"><ArrowDown size={15} /> Discover solutions</a>
        </div>

        <div className="hero-visual">
          <div className="energy-ring energy-ring-one" aria-hidden="true" />
          <div className="energy-ring energy-ring-two" aria-hidden="true" />
          <div className="hero-image-backdrop" aria-hidden="true" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.label}
              className="hero-product-stage"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.45 }}
            >
              <img className="hero-main-product" src={slide.image} alt={slide.alt} fetchPriority="high" />
              <motion.div className="hero-companion-card" animate={reduceMotion ? undefined : { y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
                <img src={slide.companion} alt={slide.companionAlt} />
              </motion.div>
              <div className="hero-solar-stamp"><Sun size={16} /><span>Power for<br /><strong>every day</strong></span></div>
              <div className="hero-product-tag"><span className="tag-dot" />{slide.label}</div>
            </motion.div>
          </AnimatePresence>

          <div className="hero-slide-controls" aria-label="Product highlights">
            <span className="slide-count">0{activeSlide + 1}<i>/</i>0{SLIDES.length}</span>
            <div className="slide-dots">
              {SLIDES.map((item, index) => (
                <button
                  type="button"
                  key={item.label}
                  className={`slide-dot ${activeSlide === index ? 'is-active' : ''}`}
                  aria-label={`Show ${item.label}`}
                  aria-pressed={activeSlide === index}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>
            <div className="slide-arrows">
              <button type="button" aria-label="Previous product highlight" onClick={() => moveSlide(-1)}><ChevronLeft size={17} /></button>
              <button type="button" aria-label="Next product highlight" onClick={() => moveSlide(1)}><ChevronRight size={17} /></button>
            </div>
          </div>
          <div className="hero-proof"><span className="proof-symbol"><Zap size={16} fill="currentColor" /></span><span>{slide.detail}</span></div>
        </div>
      </div>
      <div className="hero-bottom-line" aria-hidden="true" />
    </section>
  );
}
