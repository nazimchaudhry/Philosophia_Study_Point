import React from 'react';
import { openWhatsApp } from '../utils/whatsapp';

const Footer = ({ theme }) => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'WhatsApp',
      icon: '📱',
      url: 'https://wa.me/918433461068',
      color: 'hover:text-green-500'
    },
    {
      name: 'Facebook',
      icon: '📘',
      url: 'https://facebook.com/philosophiastudypoint',
      color: 'hover:text-blue-500'
    },
    {
      name: 'Instagram',
      icon: '📷',
      url: 'https://instagram.com/philosophiastudypoint',
      color: 'hover:text-pink-500'
    }
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Courses', href: '#courses' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  const courses = [
    'BCA - Computer Applications',
    'BBA - Business Administration',
    'BSc - Science',
    'LLB - Laws',
    'ITI - Industrial Training',
    '10th & 12th Preparation'
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className={`py-12 px-4 ${
      theme === 'dark' 
        ? 'bg-gray-900 border-t border-gray-800' 
        : 'bg-gray-800 text-white'
    }`}>
      <div className="container mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  Philosophia Study Point
                </h3>
                <p className="text-gray-400 text-sm">
                  Excellence in Education
                </p>
              </div>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Empowering students with quality education and personalized guidance 
              to achieve their academic and career goals.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="text-primary-400">📞</span>
                <span className="text-gray-400">+91 8433461068</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-primary-400">📧</span>
                <span className="text-gray-400">info@philosophiastudypoint.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-300"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Our Courses</h4>
            <ul className="space-y-2">
              {courses.map((course, index) => (
                <li key={index}>
                  <span className="text-gray-400 text-sm hover:text-primary-400 transition-colors duration-300 cursor-pointer">
                    {course}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Connect With Us</h4>
            
            {/* Social Media Links */}
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-gray-600 transform hover:scale-110 ${social.color}`}
                  title={social.name}
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>

            {/* Quick Contact */}
            <div className="space-y-3">
              <button
                onClick={() => openWhatsApp('Hello! I want to know more about your courses.')}
                className="w-full flex items-center justify-center space-x-2 py-2 px-4 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                <span>📱</span>
                <span className="text-sm">WhatsApp</span>
              </button>
              
              <button
                onClick={() => window.open('tel:+918433461068')}
                className="w-full flex items-center justify-center space-x-2 py-2 px-4 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                <span>📞</span>
                <span className="text-sm">Call Now</span>
              </button>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className={`py-6 px-6 rounded-lg mb-8 ${
          theme === 'dark' ? 'bg-gray-800' : 'bg-gray-700'
        }`}>
          <div className="text-center">
            <h4 className="text-lg font-semibold text-white mb-2">
              Stay Updated with Our Latest Courses
            </h4>
            <p className="text-gray-400 mb-4">
              Get notifications about new courses and educational opportunities
            </p>
            <button
              onClick={() => openWhatsApp('I want to subscribe to updates about new courses')}
              className="px-6 py-2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-all duration-300 transform hover:scale-105"
            >
              Subscribe via WhatsApp
            </button>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Philosophia Study Point. All rights reserved.
            </div>
            
            <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-sm">
              <button className="text-gray-400 hover:text-primary-400 transition-colors duration-300">
                Privacy Policy
              </button>
              <button className="text-gray-400 hover:text-primary-400 transition-colors duration-300">
                Terms of Service
              </button>
              <button className="text-gray-400 hover:text-primary-400 transition-colors duration-300">
                Refund Policy
              </button>
            </div>
          </div>
          
          {/* Made with love */}
          <div className="text-center mt-4 pt-4 border-t border-gray-700">
            <p className="text-gray-500 text-sm">
              Made with ❤️ for quality education | 
              <span className="text-primary-400"> Philosophia Study Point</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;