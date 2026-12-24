import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../config/business';

export default function FloatingButtons() {
  const waUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(BUSINESS.whatsappMessage)}`;

  return (
    <div className="fixed bottom-6 left-0 right-0 z-40 flex justify-between px-4 pointer-events-none" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      {/* Call Button */}
      <div className="relative pointer-events-auto group">
        <span className="absolute -top-9 left-1/2 -translate-x-1/2 bg-[#102343] text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">Call Us</span>
        {/* Pulse rings */}
        <span className="absolute inset-0 rounded-full bg-[#17479E] opacity-30 animate-ping" />
        <motion.a
          href={`tel:${BUSINESS.phone}`}
          className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-xl"
          style={{ background: 'linear-gradient(135deg, #17479E, #102343)' }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
          transition={{ repeat: Infinity, repeatDelay: 3, duration: 0.5 }}
        >
          <Phone className="w-6 h-6 text-white" />
        </motion.a>
      </div>

      {/* WhatsApp Button */}
      <div className="relative pointer-events-auto group">
        <span className="absolute -top-9 left-1/2 -translate-x-1/2 bg-[#102343] text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">Chat on WhatsApp</span>
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping" />
        <motion.a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-xl"
          style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </motion.a>
      </div>
    </div>
  );
}
