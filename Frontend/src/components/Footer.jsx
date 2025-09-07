import React from 'react';
import { FiMail, FiTwitter, FiLinkedin, FiGithub, FiRss } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white font-serif">25GenerateLeads</h3>
            <p className="font-sans">
              AI-powered business intelligence platform to help you find and connect with potential leads.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FiTwitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FiLinkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FiGithub className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white font-serif">Product</h4>
            <ul className="space-y-2 font-sans">
              <li><a href="#" className="hover:text-white transition">Features</a></li>
              <li><a href="#" className="hover:text-white transition">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition">API</a></li>
              <li><a href="#" className="hover:text-white transition">Integrations</a></li>
              <li><a href="#" className="hover:text-white transition">Changelog</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white font-serif">Resources</h4>
            <ul className="space-y-2 font-sans">
              <li><a href="#" className="hover:text-white transition">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition">Guides</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
              <li><a href="#" className="hover:text-white transition">Community</a></li>
              <li><a href="#" className="hover:text-white transition">Status</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white font-serif">Contact</h4>
            <ul className="space-y-2 font-sans">
              <li className="flex items-center">
                <FiMail className="mr-2" />
                <a href="mailto:contact@businessleadfinder.com" className="hover:text-white transition">
                  contact@businessleadfinder.com
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">Support Center</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">Feedback</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">Careers</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <a href="#" className="text-gray-400 hover:text-white transition">Terms</a>
            <a href="#" className="text-gray-400 hover:text-white transition">Privacy</a>
            <a href="#" className="text-gray-400 hover:text-white transition">Cookies</a>
          </div>
          <div className="text-gray-400 font-sans">
            © {new Date().getFullYear()} Business Lead Finder. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;