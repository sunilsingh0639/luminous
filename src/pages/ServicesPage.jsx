import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { BUSINESS, SERVICES } from '../config/business';
import { PRODUCTS } from '../config/business';
import { PRODUCT_IMAGES } from '../config/productImages';
import { MessageCircle, Loader2 } from 'lucide-react';

const SERVICE_GROUPS = [
  { title: 'Product sales', ids: ['svc-1', 'svc-2'], image: PRODUCTS.inverters[0].image, alt: PRODUCTS.inverters[0].name },
  { title: 'Installation', ids: ['svc-3', 'svc-6'], image: PRODUCT_IMAGES.solarRooftops, alt: 'Residential rooftops with installed solar panels' },
  { title: 'Repair & maintenance', ids: ['svc-5', 'svc-7'], image: PRODUCTS.solarInverters[0].image, alt: PRODUCTS.solarInverters[0].name },
  { title: 'Replacement & doorstep support', ids: ['svc-4', 'svc-8'], image: PRODUCTS.batteries[0].image, alt: PRODUCTS.batteries[0].name },
];

export default function ServicesPage() {
  const [form, setForm] = useState({ name: '', mobile: '', email: '', serviceType: '', productType: '', address: '', date: '', problem: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleWhatsApp = (e) => {
    e.preventDefault();
    if (!form.name || !form.mobile || !form.serviceType) return alert('Please fill required fields.');
    setSubmitting(true);
    const msg = `*Service Booking Request*\n\nName: ${form.name}\nMobile: ${form.mobile}\nEmail: ${form.email || 'N/A'}\nService: ${form.serviceType}\nProduct: ${form.productType || 'N/A'}\nAddress: ${form.address}\nDate: ${form.date || 'Flexible'}\nProblem: ${form.problem || 'N/A'}`;
    setTimeout(() => {
      window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
      setSubmitting(false);
    }, 800);
  };

  return (
    <>
      <Helmet>
        <title>Services | {BUSINESS.name}</title>
        <meta name="description" content="Professional inverter installation, battery replacement, repair and solar services." />
      </Helmet>

      <div>
        <div style={{ background: 'linear-gradient(135deg, #102343, #17479E)' }} className="page-banner">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Our Services</motion.h1>
            <p className="text-white/70 text-lg">Product sales, installation enquiries and ongoing service support.</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="service-page-grid">
            {SERVICE_GROUPS.map((group, i) => {
              const services = SERVICES.filter((service) => group.ids.includes(service.id));
              return (
                <motion.article key={group.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="service-page-card">
                  <div className="service-page-image">
                    <img src={group.image} alt={group.alt} loading="lazy" />
                  </div>
                  <div className="service-page-card-copy">
                    <span className="eyebrow">{group.title}</span>
                    {services.map((service) => (
                      <div className="service-page-item" key={service.id}>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                      </div>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Booking Form */}
          <div className="max-w-2xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
              <h2 className="text-3xl font-extrabold text-[#102343] mb-3">Book a Service</h2>
              <p className="text-gray-500">Fill the form below and we'll contact you via WhatsApp to confirm your booking.</p>
            </motion.div>

            <motion.form initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              onSubmit={handleWhatsApp} className="bg-white rounded-2xl p-6 sm:p-8 card-shadow space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#102343] mb-1">Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#17479E] bg-[#F4F7FA]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#102343] mb-1">Mobile *</label>
                  <input name="mobile" value={form.mobile} onChange={handleChange} required type="tel" placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#17479E] bg-[#F4F7FA]" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#102343] mb-1">Email (Optional)</label>
                <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#17479E] bg-[#F4F7FA]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#102343] mb-1">Service Type *</label>
                  <select name="serviceType" value={form.serviceType} onChange={handleChange} required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#17479E] bg-[#F4F7FA]">
                    <option value="">Select service</option>
                    {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#102343] mb-1">Product Type</label>
                  <select name="productType" value={form.productType} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#17479E] bg-[#F4F7FA]">
                    <option value="">Select product</option>
                    {['Inverter', 'Battery', 'UPS', 'Solar Inverter', 'Solar Panel', 'CVT', 'Water Purifier', 'Combo'].map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#102343] mb-1">Address</label>
                <input name="address" value={form.address} onChange={handleChange} placeholder="Your address"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#17479E] bg-[#F4F7FA]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#102343] mb-1">Preferred Date</label>
                <input name="date" value={form.date} onChange={handleChange} type="date"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#17479E] bg-[#F4F7FA]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#102343] mb-1">Problem Description</label>
                <textarea name="problem" value={form.problem} onChange={handleChange} rows={3} placeholder="Describe the issue..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#17479E] bg-[#F4F7FA] resize-none" />
              </div>
              <button type="submit" disabled={submitting}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-white transition-all hover:opacity-90 disabled:opacity-70"
                style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
                {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <MessageCircle className="w-5 h-5" />}
                {submitting ? 'Opening WhatsApp...' : 'Submit via WhatsApp'}
              </button>
              <p className="text-xs text-gray-400 text-center">This will open WhatsApp with your booking details pre-filled.</p>
            </motion.form>
          </div>
        </div>
      </div>
    </>
  );
}
