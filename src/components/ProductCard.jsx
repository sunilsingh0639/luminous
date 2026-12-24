import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone, Eye, CheckCircle } from 'lucide-react';
import { BUSINESS } from '../config/business';

export default function ProductCard({ product, index = 0 }) {
  const waMsg = `Hello, I am interested in ${product.name} (Model: ${product.model || product.name}). Please provide more details and pricing.`;
  const waUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(waMsg)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="bg-white rounded-2xl overflow-hidden card-shadow group flex flex-col"
    >
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-blue-50 to-green-50 overflow-hidden flex items-center justify-center p-4">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
          />
        ) : null}
        <div className={`${product.image ? 'hidden' : 'flex'} items-center justify-center w-full h-full`}>
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#17479E] to-[#006B43] flex items-center justify-center">
            <span className="text-white text-3xl">⚡</span>
          </div>
        </div>
        {product.warranty && (
          <span className="absolute top-3 right-3 bg-[#006B43] text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
            <CheckCircle className="w-3 h-3" /> {product.warranty}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-[#102343] text-base mb-1 line-clamp-2">{product.name}</h3>
        {product.model && <p className="text-xs text-gray-500 mb-1">Model: {product.model}</p>}
        {product.capacity && (
          <span className="inline-block bg-blue-50 text-[#17479E] text-xs font-medium px-2 py-0.5 rounded-full mb-2 w-fit">
            {product.capacity}
          </span>
        )}

        {product.specs && (
          <ul className="space-y-1 mb-3 flex-1">
            {product.specs.slice(0, 3).map((spec, i) => (
              <li key={i} className="flex items-center gap-1.5 text-xs text-gray-600">
                <span className="w-1.5 h-1.5 rounded-full bg-[#80BC41] shrink-0" />
                {spec}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[#17479E] font-semibold text-sm">{product.price || 'Get Latest Price'}</span>
          </div>

          <div className="flex gap-2">
            <Link
              to={`/products/${product.type}/${product.id}`}
              className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-medium border-2 border-[#17479E] text-[#17479E] hover:bg-[#17479E] hover:text-white transition-all"
            >
              <Eye className="w-3.5 h-3.5" /> View
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-medium text-white transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
            >
              <MessageCircle className="w-3.5 h-3.5" /> Enquire
            </a>
          </div>
          <a
            href={`tel:${BUSINESS.phone}`}
            className="mt-2 w-full flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-medium text-white transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #17479E, #006B43)' }}
          >
            <Phone className="w-3.5 h-3.5" /> Call Now
          </a>
        </div>
      </div>
    </motion.div>
  );
}
