import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { BUSINESS } from '../config/business';
import { Phone, MapPin, MessageCircle, Navigation, Loader2, FileText } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', mobile: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleWhatsApp = (e) => {
    e.preventDefault();
    if (!form.name || !form.mobile) return alert('Please fill in your name and mobile number.');
    setSubmitting(true);
    const msg = `*Enquiry from Website*\n\nName: ${form.name}\nMobile: ${form.mobile}\nMessage: ${form.message || 'General enquiry'}`;
    setTimeout(() => {
      window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
      setSubmitting(false);
    }, 800);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | {BUSINESS.name}</title>
        <meta name="description" content={`Contact ${BUSINESS.name} in Jaipur for inverter, battery and solar enquiries. Call Shankar Lal at +91 9690308953.`} />
      </Helmet>

      <div>
        <div style={{ background: 'linear-gradient(135deg, #102343, #17479E)' }} className="page-banner">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
              Contact Us
            </motion.h1>
            <p className="text-white/70 text-lg">Get in touch for product enquiries, service bookings and expert consultation.</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Info */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-2xl font-bold text-[#102343] mb-6">Get In Touch</h2>

              {/* Address */}
              <div className="flex gap-4 bg-white rounded-xl p-4 mb-3 shadow-sm border border-gray-100">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Address</p>
                  <p className="text-[#102343] font-medium text-sm leading-relaxed">{BUSINESS.address}</p>
                </div>
              </div>

              {/* GSTIN */}
              <div className="flex gap-4 bg-white rounded-xl p-4 mb-3 shadow-sm border border-gray-100">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">GSTIN</p>
                  <p className="text-[#102343] font-medium text-sm">{BUSINESS.gstin}</p>
                </div>
              </div>

              {/* Contacts */}
              {BUSINESS.contacts.map((c) => (
                <div key={c.phonePlain} className="flex gap-4 bg-white rounded-xl p-4 mb-3 shadow-sm border border-gray-100">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">{c.name}</p>
                    <a href={`tel:${c.phonePlain}`} className="text-[#102343] font-medium hover:text-[#17479E] transition-colors text-sm">{c.phone}</a>
                  </div>
                </div>
              ))}

              <div className="flex gap-3 mt-6">
                <a href={`tel:${BUSINESS.phonePlain}`}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white text-sm"
                  style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a href={BUSINESS.mapUrl} target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold border-2 border-[#17479E] text-[#17479E] hover:bg-blue-50 transition-colors text-sm">
                  <Navigation className="w-4 h-4" /> Get Directions
                </a>
              </div>

              {/* Map */}
              <div className="mt-6 rounded-2xl overflow-hidden shadow-md h-52 bg-gray-100">
                <iframe
                  src={BUSINESS.mapEmbed}
                  width="100%" height="100%" style={{ border: 0 }}
                  allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Manju Enterprises Location"
                />
              </div>
            </motion.div>

            {/* Form */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-2xl font-bold text-[#102343] mb-6">Send an Enquiry</h2>
              <form onSubmit={handleWhatsApp} className="bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-gray-100 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#102343] mb-1">Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#17479E] bg-[#F4F7FA] text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#102343] mb-1">Mobile *</label>
                  <input name="mobile" value={form.mobile} onChange={handleChange} required type="tel" placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#17479E] bg-[#F4F7FA] text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#102343] mb-1">Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="How can we help you?"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#17479E] bg-[#F4F7FA] resize-none text-sm" />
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
