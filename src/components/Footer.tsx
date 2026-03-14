import { Link } from 'react-router-dom';
import { Instagram, Facebook, MessageCircle, MapPin, Phone, Clock } from 'lucide-react';

import { CONTACT_INFO } from '../constants';

export const Footer = () => {
  return (
    <footer className="bg-black text-white pt-12 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand & Socials */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-amber-500">KIDORA PHONES</h3>
            <p className="text-gray-400 mb-6 max-w-xs">
              100% original iPhones with flexible installment plans. Own your dream phone today.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} className="text-gray-400 hover:text-amber-500 transition-colors">
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/" className="hover:text-amber-500 transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-amber-500 transition-colors">Shop</Link></li>
              <li><Link to="/installment-plan" className="hover:text-amber-500 transition-colors">Installments</Link></li>
              <li><Link to="/about" className="hover:text-amber-500 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-amber-500 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-500 shrink-0" />
                <span>{CONTACT_INFO.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-500 shrink-0" />
                <span>{CONTACT_INFO.phone1} / {CONTACT_INFO.phone2}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-amber-500 shrink-0" />
                <span>{CONTACT_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          <p className="mb-2">Proudly Ghanaian 🇬🇭</p>
          <p>&copy; {new Date().getFullYear()} Kidora Phones & Accessories. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
};
