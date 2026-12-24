import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Plus, Zap } from 'lucide-react';
import { BUSINESS, PRODUCTS } from '../config/business';

export default function ComboSection() {
  return (
    <section className="section-space combo-section" id="power-combos">
      <div className="site-container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-heading">
          <span className="eyebrow">Built around your needs</span>
          <h2 className="section-title">A better backup <span className="gradient-text">starts with the right fit</span></h2>
          <p className="section-description">Choose your space. We’ll help size a compatible system after understanding your appliances and backup needs.</p>
        </motion.div>

        <div className="combo-grid">
          {PRODUCTS.combos.map((combo, index) => {
            const message = `Hello Manju Enterprises, I am interested in a ${combo.name}. Please help me choose a compatible system for my requirements.`;
            const whatsappUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
            return (
              <motion.article
                key={combo.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                whileHover={{ y: -4 }}
                className="combo-card"
              >
                <div className="combo-card-art">
                  <span className="combo-art-label"><Zap size={13} /> {index === 3 ? 'SOLAR BACKUP' : 'POWER BACKUP'}</span>
                  <div className="combo-pair">
                    {combo.parts.map((part, partIndex) => (
                      <div className="combo-pair-item" key={part.label}>
                        <img src={part.image} alt={part.label} loading="lazy" />
                        {partIndex === 0 && <span className="combo-connection"><Plus size={16} /></span>}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="combo-card-copy">
                  <span className="combo-card-kicker">{combo.capacity}</span>
                  <h3>{combo.name}</h3>
                  <p>{combo.description}</p>
                  <div className="combo-card-actions">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="button button-green"><MessageCircle size={16} /> Enquire Now</a>
                    <Link to={`/products/combos/${combo.slug || combo.id}`} className="combo-detail-link">View details <ArrowRight size={15} /></Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
        <p className="combo-disclaimer">Product combinations are selected after checking load, backup duration and site requirements.</p>
      </div>
    </section>
  );
}
