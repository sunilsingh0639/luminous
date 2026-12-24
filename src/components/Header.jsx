import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Menu, X, ChevronDown, Phone } from 'lucide-react';
import { BUSINESS } from '../config/business';

const NAV = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  {
    label: 'Products', path: '/products',
    children: [
      { label: 'Inverters', path: '/products/inverters' },
      { label: 'Batteries', path: '/products/batteries' },
      { label: 'Solar Inverters', path: '/products/solar-inverters' },
      { label: 'Solar Batteries', path: '/products/solar-batteries' },
      { label: 'Inverter Battery Combos', path: '/products/combos' },
      { label: 'Solar Panels', path: '/products/solar-panels' },
    ],
  },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact Us', path: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setDropdown(null); }, [location]);

  return (
    <>
      {/* Scroll progress */}
      <motion.div
        className="fixed top-0 left-0 h-0.5 z-[100] origin-left"
        style={{ background: 'linear-gradient(90deg, #17479E, #80BC41)', scaleX: 0 }}
        id="scroll-progress"
      />

      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className={`font-bold text-lg leading-none block ${scrolled ? 'text-[#102343]' : 'text-white'}`}>LUMINOUS</span>
                <span className={`text-xs leading-none ${scrolled ? 'text-[#17479E]' : 'text-[#80BC41]'}`}>Power Solutions</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV.map((item) => (
                <div key={item.label} className="relative group"
                  onMouseEnter={() => item.children && setDropdown(item.label)}
                  onMouseLeave={() => setDropdown(null)}
                >
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'text-[#17479E] bg-blue-50'
                          : scrolled ? 'text-[#102343] hover:text-[#17479E] hover:bg-blue-50' : 'text-white/90 hover:text-white hover:bg-white/10'
                      }`
                    }
                  >
                    {item.label}
                    {item.children && <ChevronDown className="w-3.5 h-3.5" />}
                  </NavLink>

                  {item.children && dropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50"
                    >
                      {item.children.map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          className={({ isActive }) =>
                            `block px-4 py-2.5 text-sm transition-colors ${isActive ? 'bg-blue-50 text-[#17479E] font-medium' : 'text-[#102343] hover:bg-blue-50 hover:text-[#17479E]'}`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a href={`tel:${BUSINESS.phone}`} className={`flex items-center gap-1.5 text-sm font-medium ${scrolled ? 'text-[#17479E]' : 'text-white'}`}>
                <Phone className="w-4 h-4" /> {BUSINESS.phone}
              </a>
              <Link
                to="/contact"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
                style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}
              >
                Get a Quote
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className={`lg:hidden p-2 rounded-lg ${scrolled ? 'text-[#102343]' : 'text-white'}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
                {NAV.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    {item.children ? (
                      <div>
                        <button
                          className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[#102343] font-medium"
                          onClick={() => setDropdown(dropdown === item.label ? null : item.label)}
                        >
                          {item.label} <ChevronDown className={`w-4 h-4 transition-transform ${dropdown === item.label ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence>
                          {dropdown === item.label && (
                            <motion.div
                              initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                              className="overflow-hidden pl-4"
                            >
                              {item.children.map((child) => (
                                <NavLink key={child.path} to={child.path}
                                  className={({ isActive }) => `block px-3 py-2 text-sm rounded-lg ${isActive ? 'text-[#17479E] font-medium' : 'text-gray-600'}`}
                                >
                                  {child.label}
                                </NavLink>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <NavLink to={item.path}
                        className={({ isActive }) => `block px-3 py-2.5 rounded-lg font-medium ${isActive ? 'bg-blue-50 text-[#17479E]' : 'text-[#102343]'}`}
                      >
                        {item.label}
                      </NavLink>
                    )}
                  </motion.div>
                ))}
                <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
                  <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-2 px-3 py-2.5 text-[#17479E] font-medium">
                    <Phone className="w-4 h-4" /> {BUSINESS.phone}
                  </a>
                  <Link to="/contact" className="text-center py-3 rounded-xl text-white font-semibold" style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
                    Get a Quote
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
