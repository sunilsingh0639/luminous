import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { PRODUCTS, BUSINESS } from '../config/business';
import { MessageCircle, Phone, CheckCircle, ArrowLeft, ChevronRight, Calendar, Tag } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import ProductVisual from '../components/ProductVisual';

const ALL = [
  ...PRODUCTS.inverters,
  ...PRODUCTS.batteries,
  ...PRODUCTS.solarInverters,
  ...PRODUCTS.solarBatteries,
  ...PRODUCTS.solarPanels,
  ...PRODUCTS.combos,
  ...PRODUCTS.ups,
  ...PRODUCTS.cvt,
  ...PRODUCTS.waterPurifiers,
];

export default function ProductDetailPage() {
  const { category, productSlug } = useParams();

  // Find by slug first, then fall back to id for backward compat
  const product = ALL.find(p => p.slug === productSlug) || ALL.find(p => p.id === productSlug);

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F7FA]">
      <div className="text-center p-8">
        <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-4">
          <Tag className="w-8 h-8 text-[#17479E]" />
        </div>
        <p className="text-2xl font-bold text-[#102343] mb-2">Product not found</p>
        <p className="text-gray-500 mb-6">The product you are looking for may have been moved or is no longer available.</p>
        <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white" style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
          <ArrowLeft className="w-4 h-4" /> Browse All Products
        </Link>
      </div>
    </div>
  );

  const waMsg = `Hello Manju Enterprises, I am interested in ${product.name}${product.model ? ` - ${product.model}` : ''}. Please share the latest price, availability and warranty details.`;
  const waUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(waMsg)}`;
  const related = ALL.filter(p => p.type === product.type && p.id !== product.id).slice(0, 4);
  const catPath = `/products/${product.type}`;

  return (
    <>
      <Helmet>
        <title>{product.name} | {BUSINESS.name}</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <div className="min-h-screen bg-[#F4F7FA]">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav className="flex items-center gap-1.5 text-xs text-gray-400" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-[#17479E] transition-colors">Home</Link>
              <ChevronRight size={12} />
              <Link to="/products" className="hover:text-[#17479E] transition-colors">Products</Link>
              <ChevronRight size={12} />
              <Link to={catPath} className="hover:text-[#17479E] transition-colors capitalize">{product.type?.replace(/-/g, ' ')}</Link>
              <ChevronRight size={12} />
              <span className="text-[#102343] font-medium truncate max-w-[200px]">{product.name}</span>
            </nav>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link to={catPath} className="inline-flex items-center gap-2 text-[#17479E] mb-6 hover:gap-3 transition-all text-sm font-medium">
            <ArrowLeft className="w-4 h-4" /> Back to {product.type?.replace(/-/g, ' ')}
          </Link>

          <div className="grid lg:grid-cols-2 gap-10 mb-14">
            {/* Image */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="product-detail-visual">
              <ProductVisual product={product} />
            </motion.div>

            {/* Details */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
              <span className="inline-block bg-blue-50 text-[#17479E] text-xs font-semibold px-3 py-1 rounded-full mb-3 capitalize">
                {product.type?.replace(/-/g, ' ')}
              </span>
              {product.brand && (
                <p className="text-[#006B43] text-xs font-bold uppercase tracking-wider mb-1">{product.brand}</p>
              )}
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102343] mb-2">{product.name}</h1>
              {product.model && (
                <p className="text-gray-500 text-sm mb-1">Model: <span className="font-semibold text-[#102343]">{product.model}</span></p>
              )}
              {product.capacity && (
                <p className="text-gray-500 text-sm mb-4">Capacity: <span className="font-semibold text-[#17479E]">{product.capacity}</span></p>
              )}

              {product.warranty && (
                <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-4 py-2.5 mb-5 w-fit">
                  <CheckCircle className="w-4 h-4 text-[#006B43]" />
                  <span className="text-[#006B43] text-sm font-medium">Warranty: {product.warranty}</span>
                </div>
              )}

              {product.description && (
                <p className="text-gray-600 leading-relaxed mb-6 text-sm">{product.description}</p>
              )}

              {product.specs && product.specs.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-bold text-[#102343] mb-3 text-sm">Key Specifications</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.specs.map((spec, i) => (
                      <div key={i} className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-gray-100">
                        <span className="w-2 h-2 rounded-full bg-[#80BC41] shrink-0" />
                        <span className="text-sm text-gray-700">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="text-lg font-bold text-[#17479E] mb-5">{product.price || 'Contact for Latest Price'}</div>

              <div className="flex flex-col sm:flex-row gap-3 mb-3">
                <a href={waUrl} target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white text-sm"
                  style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
                  <MessageCircle className="w-5 h-5" /> WhatsApp Enquiry
                </a>
                <a href={`tel:${BUSINESS.phonePlain}`}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white text-sm"
                  style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
                  <Phone className="w-5 h-5" /> Call for Price
                </a>
              </div>
              <Link to="/contact"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold border-2 border-[#17479E] text-[#17479E] hover:bg-blue-50 transition-colors text-sm">
                <Calendar className="w-4 h-4" /> Book Installation / Request Service
              </Link>
            </motion.div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-[#102343] mb-6">Related Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
