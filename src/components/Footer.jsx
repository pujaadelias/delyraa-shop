import React from 'react';
import { Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-delyraa-cream-100 pt-16 pb-8 border-t border-delyraa-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <span className="font-playfair text-3xl font-bold text-delyraa-pink-500">
              Delyraa
            </span>
            <p className="text-gray-600 leading-relaxed max-w-xs">
              Elevating your beauty and style with carefully curated feminine essentials. Modern luxury for the elegant woman.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Twitter, Facebook].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-delyraa-pink-400 hover:bg-delyraa-pink-400 hover:text-white transition-all shadow-soft">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {['New Arrivals', 'Best Sellers', 'Skincare Rituals', 'Modern Fashion', 'Daily Essentials'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-600 hover:text-delyraa-pink-500 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help & Support */}
          <div>
            <h3 className="font-playfair text-xl font-bold mb-6">Help & Support</h3>
            <ul className="space-y-4">
              {['Order Tracking', 'Shipping Policy', 'Returns & Refunds', 'Privacy Policy', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-600 hover:text-delyraa-pink-500 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-playfair text-xl font-bold mb-6">Store Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-600">
                <MapPin className="text-delyraa-pink-400 shrink-0" size={20} />
                <span>123 Pastel Avenue, Beauty District, Kota Cirebon</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-600">
                <Phone className="text-delyraa-pink-400 shrink-0" size={20} />
                <span>+62 831 4105 7670</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-600">
                <Instagram className="text-delyraa-pink-400 shrink-0" size={20} />
                <span>@pujaadlia_srydii</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-delyraa-pink-200 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Delyraa. All rights reserved. Designed with Love.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
