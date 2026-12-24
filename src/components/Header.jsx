import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Clock3, Mail, MapPin, Menu, Phone, X, Zap } from 'lucide-react';
import { BUSINESS, CATEGORIES } from '../config/business';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact Us', path: '/contact' },
];

const isConfigured = (value) => value && !/[X]|\[/.test(value);

function Brand({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="brand-lockup" aria-label="Luminous Power Solutions home">
      <span className="brand-symbol"><Zap aria-hidden="true" size={22} fill="currentColor" /></span>
      <span className="brand-copy">
        <strong>LUMINOUS</strong>
        <small>POWER SOLUTIONS</small>
      </span>
    </Link>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const location = useLocation();
  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileProductsOpen(false);
  };

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [mobileOpen]);

  return (
    <>
      <div id="scroll-progress" aria-hidden="true" />
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="utility-bar">
          <div className="site-container utility-inner">
            <div className="utility-contact">
              {isConfigured(BUSINESS.phone) && (
                <a href={`tel:${BUSINESS.phone}`}><Phone size={13} /> {BUSINESS.phone}</a>
              )}
              {isConfigured(BUSINESS.email) && (
                <a href={`mailto:${BUSINESS.email}`}><Mail size={13} /> {BUSINESS.email}</a>
              )}
            </div>
            <div className="utility-meta">
              {isConfigured(BUSINESS.address) && <span><MapPin size={13} /> {BUSINESS.address}</span>}
              {BUSINESS.hours?.weekdays && <span><Clock3 size={13} /> {BUSINESS.hours.weekdays}</span>}
            </div>
          </div>
        </div>

        <div className="site-container main-nav">
          <Brand onClick={() => setMobileOpen(false)} />

          <nav className="desktop-nav" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>About Us</NavLink>
            <div
              className="products-nav"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
              onFocus={() => setProductsOpen(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setProductsOpen(false);
              }}
            >
              <Link to="/products" className={`nav-link products-trigger ${location.pathname.startsWith('/products') ? 'active' : ''}`}>
                Products <ChevronDown size={15} />
              </Link>
              <AnimatePresence>
                {productsOpen && (
                  <motion.div
                    className="mega-menu"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="mega-heading">
                      <div><span className="eyebrow">THE LUMINOUS RANGE</span><strong>Find the right power solution</strong></div>
                      <Link to="/products" className="mega-all-link">View all products <ArrowUpRight size={15} /></Link>
                    </div>
                    <div className="mega-grid">
                      {CATEGORIES.map((category) => (
                        <Link to={category.path} className="mega-item" key={category.id}>
                          <span className="mega-thumbnail"><img src={category.image} alt="" loading="lazy" /></span>
                          <span><strong>{category.label}</strong><small>{category.description}</small></span>
                          <ArrowUpRight size={15} className="mega-arrow" />
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {NAV_ITEMS.slice(2).map((item) => (
              <NavLink key={item.path} to={item.path} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <Link to="/contact" className="button button-primary header-quote">Get a Quote <ArrowUpRight size={16} /></Link>
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((open) => !open)}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? 'close' : 'open'}
                  initial={{ opacity: 0, rotate: -40, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 40, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                >
                  {mobileOpen ? <X size={23} /> : <Menu size={23} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            >
              <motion.nav
                id="mobile-navigation"
                className="mobile-nav-panel"
                aria-label="Mobile navigation"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 28, stiffness: 280 }}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="mobile-nav-top"><Brand onClick={() => setMobileOpen(false)} /><button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={22} /></button></div>
                <div className="mobile-nav-links">
                  <NavLink to="/" end onClick={closeMobileMenu} className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
                  <NavLink to="/about" onClick={closeMobileMenu} className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>About Us</NavLink>
                  <div className="mobile-products-group">
                    <button type="button" className="mobile-nav-link mobile-products-trigger" aria-expanded={mobileProductsOpen} onClick={() => setMobileProductsOpen((open) => !open)}>
                      Products <ChevronDown size={17} className={mobileProductsOpen ? 'rotated' : ''} />
                    </button>
                    <AnimatePresence initial={false}>
                      {mobileProductsOpen && (
                        <motion.div className="mobile-product-links" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                          {CATEGORIES.map((category) => (
                            <Link to={category.path} key={category.id} onClick={closeMobileMenu} className="mobile-product-link">
                              <img src={category.image} alt="" loading="lazy" /> {category.label}
                            </Link>
                          ))}
                          <Link to="/products" onClick={closeMobileMenu} className="mobile-product-all">Browse all products <ArrowUpRight size={15} /></Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  {NAV_ITEMS.slice(2).map((item) => (
                    <NavLink key={item.path} to={item.path} onClick={closeMobileMenu} className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>{item.label}</NavLink>
                  ))}
                </div>
                <div className="mobile-nav-footer">
                  {isConfigured(BUSINESS.phone) && <a className="mobile-call-link" href={`tel:${BUSINESS.phone}`}><Phone size={16} /> {BUSINESS.phone}</a>}
                  <Link to="/contact" onClick={closeMobileMenu} className="button button-primary mobile-quote">Get a Quote <ArrowUpRight size={16} /></Link>
                </div>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
