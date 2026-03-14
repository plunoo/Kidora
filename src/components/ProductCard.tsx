import React from 'react';
import { MessageCircle, ShieldCheck } from 'lucide-react';

import { Product } from '../types';
import { CONTACT_INFO } from '../constants';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const whatsappMsg = encodeURIComponent(`Hi Kidora, I'm interested in the ${product.model} ${product.storage} (GHC ${product.price}). Can you tell me more about the installment plan?`);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col h-full"
    >
      <div className="aspect-square bg-gray-50 relative flex items-center justify-center p-8">
        <img
          src={`https://picsum.photos/seed/${product.model.replace(' ', '')}/400/400`}
          alt={product.model}
          className="max-h-full object-contain mix-blend-multiply"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-black text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
            {product.category}
          </span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-gray-900">{product.model}</h3>
            <p className="text-sm text-gray-500">{product.storage}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400 line-through">GHC {Math.round(product.price * 1.1)}</p>
            <p className="text-lg font-bold text-amber-600">GHC {product.price}</p>
          </div>
        </div>

        <div className="bg-amber-50 rounded-xl p-3 mb-4 border border-amber-100">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span className="text-xs font-bold text-amber-800 uppercase tracking-tight">Installment Plan</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-[10px] text-amber-600 uppercase font-semibold">Deposit</p>
              <p className="text-sm font-bold text-gray-900">GHC {product.deposit}</p>
            </div>
            <div>
              <p className="text-[10px] text-amber-600 uppercase font-semibold">Weekly</p>
              <p className="text-sm font-bold text-gray-900">GHC {product.weekly}</p>
            </div>
            <div>
              <p className="text-[10px] text-amber-600 uppercase font-semibold">Monthly</p>
              <p className="text-sm font-bold text-gray-900">GHC {product.monthly}</p>
            </div>
          </div>
        </div>

        <a
          href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto w-full bg-black text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          Enquire on WhatsApp
        </a>
      </div>
    </motion.div>
  );
};
