
import React from 'react';
import { ArrowUp, Facebook, Github, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-ssl-blue/10">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo and Description */}
          <div className="md:col-span-1">
            <a href="/" className="flex items-center space-x-2 mb-4">
              <img 
                src="/lovable-uploads/edaafb26-5250-4893-b2c1-110244641bc1.png" 
                alt="SSL Wireless Logo" 
                className="h-8" 
              />
            </a>
            <p className="text-ssl-gray text-sm mb-6">
              Providing innovative wireless solutions and structured FAQ management for efficient customer service.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors">
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-ssl-dark mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors text-sm">
                  Products
                </a>
              </li>
              <li>
                <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors text-sm">
                  Solutions
                </a>
              </li>
              <li>
                <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors text-sm">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-ssl-dark mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors text-sm">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors text-sm">
                  Knowledge Base
                </a>
              </li>
              <li>
                <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors text-sm">
                  Live Chat
                </a>
              </li>
              <li>
                <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors text-sm">
                  Support Tickets
                </a>
              </li>
              <li>
                <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors text-sm">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-ssl-dark mb-4">Legal</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors text-sm">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors text-sm">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors text-sm">
                  GDPR Compliance
                </a>
              </li>
              <li>
                <a href="#" className="text-ssl-gray hover:text-ssl-blue transition-colors text-sm">
                  Security
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-10 mt-10 border-t border-ssl-blue/10">
          <p className="text-ssl-gray text-sm">
            © {new Date().getFullYear()} SSL Wireless. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="mt-4 md:mt-0 inline-flex items-center text-ssl-gray hover:text-ssl-blue transition-colors"
          >
            Back to top <ArrowUp className="ml-2 h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
