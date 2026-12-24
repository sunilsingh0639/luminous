import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, X } from 'lucide-react';
import { BUSINESS } from '../config/business';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true" fill="currentColor">
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.1.55 4.14 1.6 5.94L.12 24l6.34-1.66a11.88 11.88 0 0 0 5.64 1.43h.01c6.55 0 11.88-5.33 11.88-11.89a11.81 11.81 0 0 0-3.47-8.4Zm-8.42 18.27h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.67-.24-.37a9.86 9.86 0 0 1-1.51-5.23c0-5.44 4.43-9.87 9.88-9.87a9.8 9.8 0 0 1 6.99 2.9 9.8 9.8 0 0 1 2.89 6.99c0 5.44-4.43 9.87-9.85 9.87Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.08-.3-.15-1.25-.46-2.39-1.48-.88-.78-1.48-1.76-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.2 5.07 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function FloatingButtons() {
  const [callOpen, setCallOpen] = useState(false);
  const waUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(BUSINESS.whatsappMessage)}`;

  return (
    <>
      {/* Call popup */}
      <AnimatePresence>
        {callOpen && (
          <motion.div
            className="fixed bottom-24 left-4 z-50 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 w-64"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-bold text-[#102343] text-sm">Call Us</span>
              <button onClick={() => setCallOpen(false)} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors" aria-label="Close">
                <X size={14} />
              </button>
            </div>
            <div className="space-y-2">
              {BUSINESS.contacts.map((c) => (
                <a
                  key={c.phonePlain}
                  href={`tel:${c.phonePlain}`}
                  onClick={() => setCallOpen(false)}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-blue-50 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
                    <Phone size={14} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#102343] group-hover:text-[#17479E]">{c.name}</p>
                    <p className="text-xs text-gray-500">{c.phone}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-6 left-0 right-0 z-40 flex justify-between px-4 pointer-events-none floating-contact">
        {/* Call button */}
        <motion.button
          type="button"
          onClick={() => setCallOpen((o) => !o)}
          className="pointer-events-auto floating-contact-button floating-call"
          aria-label="Call Us"
          title="Call Us"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          animate={{ rotate: [0, -7, 7, -7, 7, 0] }}
          transition={{ repeat: Infinity, repeatDelay: 4, duration: 0.55 }}
        >
          <Phone size={21} />
          <span className="floating-tooltip">Call Us</span>
        </motion.button>

        {/* WhatsApp button */}
        <motion.a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto floating-contact-button floating-whatsapp"
          aria-label="Chat with us on WhatsApp"
          title="Chat on WhatsApp"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
        >
          <WhatsAppIcon />
          <span className="floating-tooltip">WhatsApp</span>
        </motion.a>
      </div>
    </>
  );
}
