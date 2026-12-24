import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, ClipboardCheck, Headphones, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

const REASONS = [
  { icon: ClipboardCheck, title: 'Choose with clarity', description: 'Get guidance based on your appliances, backup goals and site requirements.' },
  { icon: BadgeCheck, title: 'Genuine product range', description: 'Explore Luminous products with model information and manufacturer details.' },
  { icon: Wrench, title: 'Help beyond the sale', description: 'Discuss installation, maintenance and service needs with our team.' },
  { icon: Headphones, title: 'A real person to contact', description: 'Reach out for a quote, product question or service booking.' },
];

export default function WhyChooseUs() {
  return (
    <section className="section-space why-section">
      <div className="site-container">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-heading">
          <span className="eyebrow">A helpful place to start</span>
          <h2 className="section-title">Power decisions, <span className="gradient-text">made simpler.</span></h2>
          <p className="section-description">Clear options and practical support for your backup or solar project.</p>
        </motion.div>

        <div className="why-grid">
          {REASONS.map(({ icon: Icon, title, description }, index) => (
            <motion.article key={title} className="why-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
              <span className="why-icon"><Icon size={20} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </motion.article>
          ))}
        </div>
        <div className="why-link-wrap"><Link to="/about" className="text-link">More about us <ArrowRight size={16} /></Link></div>
      </div>
    </section>
  );
}
