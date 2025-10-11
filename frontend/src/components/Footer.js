import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal border-t border-gunmetal mt-16">
      <div className="hh-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="text-2xl font-bold text-gradient display-font">
              HeelHook
            </div>
            <p className="text-muted text-sm leading-relaxed">
              Premium motorcycle heel support engineered for the long haul. 
              Reducing fatigue and enhancing comfort for every ride.
            </p>
            <div className="flex items-center space-x-2">
              <div className="hh-madeusa">
                <span className="dot"></span>
                <span className="text-sm font-medium">Made in USA</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-chrome font-semibold">Quick Links</h4>
            <nav className="space-y-2">
              <Link to="/products" className="hh-link block text-sm">
                Products
              </Link>
              <Link to="/about" className="hh-link block text-sm">
                About Us
              </Link>
              <Link to="/contact" className="hh-link block text-sm">
                Contact
              </Link>
              <Link to="/veterans" className="hh-link block text-sm">
                Veterans Discount
              </Link>
              <Link to="/groups" className="hh-link block text-sm">
                Group Discounts
              </Link>
            </nav>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="text-chrome font-semibold">Customer Service</h4>
            <nav className="space-y-2">
              <a href="#" className="hh-link block text-sm">
                Shipping & Returns
              </a>
              <a href="#" className="hh-link block text-sm">
                Installation Guide
              </a>
              <a href="#" className="hh-link block text-sm">
                Warranty
              </a>
              <a href="#" className="hh-link block text-sm">
                FAQ
              </a>
              <a href="#" className="hh-link block text-sm">
                Support
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-chrome font-semibold">Get in Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-muted">
                <MapPin size={16} className="text-steel" />
                <span>Made in USA</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted">
                <Mail size={16} className="text-steel" />
                <a href="mailto:support@heelhook.com" className="hh-link">
                  support@heelhook.com
                </a>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted">
                <Phone size={16} className="text-steel" />
                <a href="tel:+1-800-HEELHOOK" className="hh-link">
                  1-800-HEELHOOK
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4">
              <h5 className="text-chrome font-medium mb-3 text-sm">Follow Us</h5>
              <div className="flex items-center space-x-3">
                <a
                  href="#"
                  className="hh-btn-outline p-2 text-steel hover:text-chrome transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href="#"
                  className="hh-btn-outline p-2 text-steel hover:text-chrome transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="#"
                  className="hh-btn-outline p-2 text-steel hover:text-chrome transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gunmetal mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted">
              © {currentYear} HeelHook. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="hh-link">Privacy Policy</a>
              <a href="#" className="hh-link">Terms of Service</a>
              <a href="#" className="hh-link">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;