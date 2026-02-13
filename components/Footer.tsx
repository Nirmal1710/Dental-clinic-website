
import React from 'react';
import { Smile, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo & About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Smile className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold">SparkleDental</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Providing world-class dental care since 2010. We believe in technology-driven patient comfort and beautiful results.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-400 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/book" className="hover:text-white transition-colors">Appointments</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Orthodontics</li>
              <li>Root Canal Treatment</li>
              <li>Cosmetic Filling</li>
              <li>Teeth Whitening</li>
              <li>Gum Treatment</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="flex items-start space-x-3 text-sm text-gray-400">
              <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
              <span>123 Dental Street, Medical Plaza, Suite 456, New York</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-gray-400">
              <Phone className="w-5 h-5 text-blue-500 shrink-0" />
              <span>+1 (555) 000-1111</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-gray-400">
              <Mail className="w-5 h-5 text-blue-500 shrink-0" />
              <span>hello@sparkledental.com</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Sparkle Dental Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
