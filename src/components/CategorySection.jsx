import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Battery, Sun, BatteryCharging, Package, Grid2x2, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../config/business';

const ICONS = { Zap, Battery, Sun, BatteryCharging, Package, Grid: Grid2x2 };

export default function CategorySection() {
  return (
    <section className="section-space category-section" id="product-categories">
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading"
        >
          <span className="eyebrow">Explore the range</span>
          <h2 className="section-title">
            Power for <span className="gradient-text">every need</span>
          </h2>
          <p className="section-description">Thoughtful backup and solar options for your home, workplace or next project.</p>
        </motion.div>

        <div className="category-grid">
          {CATEGORIES.map((cat, i) => {
            const Icon = ICONS[cat.icon] || Zap;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="category-card group"
              >
                <Link to={cat.path} className="category-card-link">
                  <div className="category-image-wrap">
                    <span className="category-icon"><Icon size={17} /></span>
                    <img src={cat.image} alt={cat.label} loading="lazy" />
                  </div>
                  <div className="category-card-copy">
                    <h3>{cat.label}</h3>
                    <p>{cat.description}</p>
                    <span className="category-explore">Explore range <ArrowRight size={16} /></span>
                  </div>
                </Link>
                <div className={`category-accent bg-gradient-to-r ${cat.color}`} aria-hidden="true" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
