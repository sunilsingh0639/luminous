import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { PRODUCTS, BUSINESS } from '../config/business';
import { MessageCircle, Phone, CheckCircle, ArrowLeft, Share2 } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const ALL = [...PRODUCTS.inverters, ...PRODUCTS.batteries, ...PRODUCTS.solarInverters, ...PRODUCTS.solarBatteries, ...PRODUCTS.solarPanels, ...PRODUCTS.combos];

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = ALL.find(p => p.id === id);

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="text-center">
        <p className="text-2xl font-bold text-[#102343] mb-4">Product not found</p>
        <Link to="/products" className="text-[#17479E] hover:underline">← Back to Products</Link>
      </div>
    </div>
  );

  const waMsg = `Hello, I am interested in ${product.name} (Model: ${product.model || product.name}). Please provide more details and pricing.`;
  const waUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(waMsg)}`;
  const related = ALL.filter(p => p.type === product.type && p.id !== product.id).slice(0, 4);

  return (
    <>
      <Helmet>
        <title>{product.name} | {BUSINESS.name}</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <div className="pt-20 min-h-screen bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Link to="/products" className="inline-flex items-center gap-2 text-[#17479E] mb-6 hover:gap-3 transition-all">
            <ArrowLeft className="w-4 h-4" /> Back to Products
          </Link>

          <div className="grid lg:grid-cols-2 gap-10 mb-16">
            {/* Image */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-2xl p-8 card-shadow flex items-center justify-center min-h-72">
              {product.image ? (
                <img src={product.image} alt={product.name} className="max-h-72 w-full object-contain"
                  onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
              ) : null}
              <div className={`${product.image ? 'hidden' : 'flex'} items-center justify-center w-full h-72`}>
                <div className="text-8xl">⚡</div>
              </div>
            </motion.div>

            {/* Details */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
              <span className="inline-block bg-blue-50 text-[#17479E] text-xs font-medium px-3 py-1 rounded-full mb-3 capitalize">{product.type?.replace('-', ' ')}</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102343] mb-2">{product.name}</h1>
              {product.model && <p className="text-gray-500 mb-1">Model: <span className="font-medium text-[#102343]">{product.model}</span></p>}
              {product.capacity && <p className="text-gray-500 mb-4">Capacity: <span className="font-medium text-[#17479E]">{product.capacity}</span></p>}

              {product.warranty && (
                <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-4 py-2.5 mb-4 w-fit">
                  <CheckCircle className="w-4 h-4 text-[#006B43]" />
                  <span className="text-[#006B43] text-sm font-medium">Warranty: {product.warranty}</span>
                </div>
              )}

              {product.description && <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>}

              {product.specs && (
                <div className="mb-6">
                  <h3 className="font-bold text-[#102343] mb-3">Key Specifications</h3>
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

              <div className="text-xl font-bold text-[#17479E] mb-6">{product.price || 'Get Latest Price'}</div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a href={waUrl} target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
                  <MessageCircle className="w-5 h-5" /> Enquire on WhatsApp
                </a>
                <a href={`tel:${BUSINESS.phone}`}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}>
                  <Phone className="w-5 h-5" /> Call Now
                </a>
              </div>
              <Link to="/contact"
                className="mt-3 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold border-2 border-[#17479E] text-[#17479E] hover:bg-blue-50 transition-colors">
                Request a Quote
              </Link>
            </motion.div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-[#102343] mb-6">Related Products</h2>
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
