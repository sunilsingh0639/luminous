import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { BUSINESS } from '../config/business';
import { Phone, Mail, MapPin, Clock, MessageCircle, Navigation, Loader2 } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', mobile: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleWhatsApp = (e) => {
    e.preventDefault();
    if (!form.name || !form.mobile) return alert('Please fill required fields.');
    setSubmitting(true);
    const msg = `*Enquiry from Website*\n\nName: ${form.name}\nMobile: ${form.mobile}\nEmail: ${form.email || 'N/A'}\nMessage: ${form.message}`;
    setTimeout(() => {
      window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
      setSubmitting(false);
    }, 800);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | {BUSINESS.name}</title>
        <meta name="description" content={`Contact ${BUSINESS.name} for inverter, battery and solar enquiries. Call or WhatsApp us today.`} />
      </Helmet>

      <div className="pt-20">
        <div style={{ background: 'linear-gradient(135deg, #102343, #17479E)' }} className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Contact Us</motion.h1>
            <p className="text-white/70 text-lg">Get in touch for product enquiries, service bookings and expert consultation.</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Info */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-2xl font-bold text-[#102343] mb-6">Get In Touch</h2>
              <div className="space-y-4 mb-8">
                {[
                  { icon: MapPin, label: 'Address', value: BUSINESS.address },
                  { icon: Phone, label: 'Phone', value: BUSINESS.phone, href: `tel:${BUSINESS.phone}` },
                  { icon: MessageCircle, label: 'WhatsApp', value: BUSINESS.phone, href: `https://wa.me/${BUSINESS.whatsapp}` },
                  { icon: Mail, label: 'Email', value: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
                  { icon: Clock, label: 'Hours', value: `${BUSINESS.hours.weekdays} | ${BUSINESS.hours.sunday}` },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex gap-4 bg-white rounded-xl p-4 card-shadow">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{label}</p>
                      {href ? (
                        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                          className="text-[#102343] font-medium hover:text-[#17479E] transition-colors">{value}</a>
                      ) : (
                        <p className="text-[#102343] font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <a href={`tel:${BUSINESS.phone}`}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a href={BUSINESS.mapUrl} target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold border-2 border-[#17479E] text-[#17479E] hover:bg-blue-50 transition-colors">
                  <Navigation className="w-4 h-4" /> Get Directions
                </a>
              </div>

              {/* Map */}
              <div className="mt-6 rounded-2xl overflow-hidden card-shadow h-48">
                <iframe
                  src={BUSINESS.mapEmbed}
                  width="100%" height="100%" style={{ border: 0 }}
                  allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Business Location"
                />
              </div>
            </motion.div>

            {/* Form */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-2xl font-bold text-[#102343] mb-6">Send an Enquiry</h2>
              <form onSubmit={handleWhatsApp} className="bg-white rounded-2xl p-6 sm:p-8 card-shadow space-y-4">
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
                <div>
                  <label className="block text-sm font-medium text-[#102343] mb-1">Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="How can we help you?"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#17479E] bg-[#F4F7FA] resize-none" />
                </div>
                <button type="submit" disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-white transition-all hover:opacity-90 disabled:opacity-70"
                  style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
                  {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <MessageCircle className="w-5 h-5" />}
                  {submitting ? 'Opening WhatsApp...' : 'Send via WhatsApp'}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
