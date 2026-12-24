import { Link } from 'react-router-dom';
import { Zap, Phone, MapPin } from 'lucide-react';
import { BUSINESS, CATEGORIES } from '../config/business';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: 'linear-gradient(135deg, #102343 0%, #0a1628 100%)' }} className="text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-base block leading-tight">MANJU ENTERPRISES</span>
                <span className="text-xs text-[#80BC41]">Inverter · Battery · Solar</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">{BUSINESS.tagline}. Serving Jaipur and surrounding areas.</p>
            <p className="text-gray-500 text-xs">GSTIN: {BUSINESS.gstin}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-[#80BC41] mb-4 uppercase text-xs tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              {[['Home', '/'], ['About Us', '/about'], ['Products', '/products'], ['Services', '/services'], ['Gallery', '/gallery'], ['Contact Us', '/contact']].map(([label, path]) => (
                <li key={path}>
                  <Link to={path} className="text-gray-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-[#80BC41] mb-4 uppercase text-xs tracking-wider">Products</h3>
            <ul className="space-y-2">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link to={cat.path} className="text-gray-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block">
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-[#80BC41] mb-4 uppercase text-xs tracking-wider">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-[#80BC41] shrink-0 mt-0.5" />
                <span>{BUSINESS.address}</span>
              </li>
              {BUSINESS.contacts.map((c) => (
                <li key={c.phonePlain}>
                  <a href={`tel:${c.phonePlain}`} className="flex gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                    <Phone className="w-4 h-4 text-[#80BC41] shrink-0" />
                    <span>{c.name}: {c.phone}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>© {year} {BUSINESS.name}. All rights reserved.</p>
          <Link to="/contact" className="hover:text-white transition-colors">Contact us</Link>
        </div>
      </div>
    </footer>
  );
}
