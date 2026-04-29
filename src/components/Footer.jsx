import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from '../assets/codepeak-logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Company: [
      { label: 'About', href: '/about' },
      { label: 'Services', href: '/services' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'Contact', href: '/contact' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Refund Policy', href: '/refund' },
    ],
  };

  const socialLinks = [
    { icon: 'f', url: '#', label: 'Facebook' },
    { icon: 'x', url: '#', label: 'Twitter' },
    { icon: 'in', url: '#', label: 'LinkedIn' },
    { icon: 'ig', url: '#', label: 'Instagram' },
    { icon: 'wa', url: 'https://wa.me/9779743568595', label: 'WhatsApp' },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-slate-700/50 bg-gradient-to-b from-slate-900 via-slate-900 to-black py-8 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-blue-600 via-transparent to-cyan-600"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <div className="mb-3 flex items-center">
              <img
                src={logo}
                alt="Code Peak Nepal"
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-gray-400">
              Making digital services affordable and accessible for businesses across Nepal.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="mb-3 text-lg font-bold font-poppins text-white">Company</h4>
            <div className="space-y-2">
              {footerLinks.Company.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="block text-sm text-gray-400 transition-colors hover:text-cyan-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="mb-3 text-lg font-bold font-poppins text-white">Legal</h4>
            <div className="space-y-2">
              {footerLinks.Legal.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="block text-sm text-gray-400 transition-colors hover:text-cyan-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="mb-3 text-lg font-bold font-poppins text-white">Contact</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <a href="mailto:info@codepeaknepal.com" className="block transition-colors hover:text-cyan-300">
                info@codepeaknepal.com
              </a>
              <a href="tel:+9779743568595" className="block transition-colors hover:text-cyan-300">
                +977 9743568595
              </a>
              <a href="https://wa.me/9779743568595" className="block transition-colors hover:text-cyan-300">
                WhatsApp
              </a>
              <p>Kathmandu, Nepal</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-6 mb-4 flex justify-center gap-3 border-t border-slate-700/50 pt-5"
        >
          {socialLinks.map((link, idx) => (
            <motion.a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-xs font-semibold text-white shadow-lg transition-all hover:from-cyan-500 hover:to-blue-600 hover:shadow-cyan-500/50 focus:outline-none focus:ring-0"
              title={link.label}
              whileTap={{ scale: 0.92 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              {link.icon}
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-slate-700/50 pt-4 text-center text-xs text-gray-500"
        >
          <p>&copy; {currentYear} CodePeak Nepal. All rights reserved.</p>
          <motion.p
            className="mt-2 flex items-center justify-center gap-1 text-gray-400"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Designed with <span className="animate-pulse text-red-500">❤️</span> for your business growth
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
