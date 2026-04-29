import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedCard from '../components/AnimatedCard';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const [selectedCategory, setSelectedCategory] = useState('Website');

  const pricingData = {
    Website: [
      {
        badge: '🥉',
        name: 'Starter Website',
        price: 40000,
        description: 'Perfect for small businesses & schools',
        delivery: '7–10 days',
        features: [
          '5–7 pages',
          'Mobile-friendly design',
          'Contact form',
          'Basic SEO setup',
          '1-year hosting',
          'Free .com.np domain support',
          '1-year free support',
        ],
      },
      {
        badge: '🥈',
        name: 'Business Website',
        price: 55000,
        description: 'Best for growing businesses & colleges',
        delivery: '10–14 days',
        features: [
          '10–15 pages',
          'Admin panel (WordPress CMS)',
          'Gallery & notices system',
          'SEO optimization',
          'Speed optimization',
          '1-year hosting',
          '1-year support',
        ],
      },
      {
        badge: '🥇',
        name: 'Premium E-Commerce Website',
        price: 80000,
        description: 'Professional online store for brands',
        delivery: '16–22 days',
        features: [
          '20+ pages with custom design',
          'Product management system',
          'Cart & checkout functionality',
          'Payment integration (Khalti/eSewa/COD)',
          'Order tracking system',
          'Advanced speed & security optimization',
          'SEO setup & optimization',
          'Admin dashboard',
          'Mobile-responsive design',
          '1-year premium support',
        ],
      },
    ],
    'Mobile App': [
      {
        badge: '📲',
        name: 'Basic App',
        price: 60000,
        description: 'Android app for business info',
        delivery: '10–14 days',
        features: [
          'Android app',
          'Business info display',
          'Contact integration',
          'Firebase backend',
          'Basic UI/UX',
          '3 months support',
        ],
      },
      {
        badge: '🏫',
        name: 'School/College App',
        price: 80000,
        description: 'Perfect for educational institutions',
        delivery: '14–18 days',
        features: [
          'Notices & updates',
          'Student login system',
          'Admin dashboard',
          'Push notifications',
          'Performance tracking',
          '6 months support',
        ],
      },
      {
        badge: '🛒',
        name: 'E-Commerce App',
        price: 100000,
        description: 'Full-featured shopping app',
        delivery: '18–25 days',
        features: [
          'Product browsing',
          'Cart system',
          'Payment integration',
          'Order tracking',
          'Admin panel',
          '1-year support',
        ],
      },
    ],
  };

  const categories = ['Website', 'Mobile App'];
  const filteredPricing = pricingData[selectedCategory];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white via-blue-50 to-slate-100 text-slate-900 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-poppins font-bold mb-6 leading-tight">
              Simple. Transparent. Fair Pricing
            </h1>
            <p className="text-xl font-roboto max-w-3xl mx-auto text-slate-600 leading-relaxed">
              No hidden charges. No surprises. Just honest pricing for professional digital solutions that deliver real results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-8 md:py-12 bg-gradient-to-b from-slate-100 via-blue-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex justify-center gap-4 mb-16 flex-wrap">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-3 rounded-lg font-poppins font-semibold transition-all text-lg ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 border-2 border-slate-200 hover:border-blue-400'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          {/* Pricing Cards */}
          <motion.div
            layout
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredPricing.map((plan, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-white border-2 border-slate-200 hover:border-blue-500 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col hover:shadow-2xl hover:-translate-y-1"
              >
                {/* Badge & Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-8">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-2xl font-poppins font-bold leading-tight">{plan.name}</h3>
                    <span className="text-4xl">{plan.badge}</span>
                  </div>
                  <p className="text-slate-300 font-roboto text-sm">{plan.description}</p>
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  {/* Price */}
                  <div className="mb-8 pb-8 border-b border-slate-200">
                    <div className="text-5xl font-poppins font-bold text-slate-900 mb-3">
                      NPR {plan.price.toLocaleString()}
                    </div>
                    <p className="text-sm text-slate-600 font-roboto flex items-center">
                      <span className="text-blue-600 mr-2">⏱️</span>
                      <span>Delivery in <span className="font-semibold">{plan.delivery}</span></span>
                    </p>
                  </div>

                  {/* Features */}
                  <div className="flex-grow mb-8">
                    <h4 className="font-poppins font-bold text-slate-900 mb-5 text-lg">What's Included:</h4>
                    <ul className="space-y-3">
                      {plan.features.map((feature, fidx) => (
                        <li key={fidx} className="flex items-start text-sm text-slate-700 font-roboto">
                          <span className="text-green-500 font-bold mr-3 flex-shrink-0 mt-0.5">✓</span>
                          <span className="leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <Link
                    to="/contact"
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-4 rounded-lg font-poppins font-bold text-center transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Get Started Now
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Renewal & Support Costs */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-blue-50 via-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-slate-900 mb-4">
              Yearly Renewal Costs
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Keep your website running smoothly with affordable yearly renewals
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: '🌐',
                title: 'Hosting Renewal',
                cost: 'NPR 8,000',
                period: '/year',
                desc: 'Keep your website online and accessible 24/7',
              },
              {
                icon: '🔧',
                title: 'Maintenance Service',
                cost: 'NPR 5,000–10,000',
                period: '/year',
                desc: 'Updates, security patches, and technical support',
              },
              {
                icon: '🔐',
                title: 'Domain Renewal',
                cost: 'NPR 1,500',
                period: '/year',
                desc: 'Keep your domain name registered and active',
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-white border border-slate-200 hover:border-green-400 hover:shadow-lg rounded-xl p-8 text-center transition-all"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-poppins font-bold text-slate-900 mb-2">{item.title}</h3>
                <div className="mb-3">
                  <span className="text-3xl font-poppins font-bold text-green-600">{item.cost}</span>
                  <span className="text-slate-600 font-roboto">{item.period}</span>
                </div>
                <p className="text-slate-600 font-roboto text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Payment Terms */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-white via-blue-50 to-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-slate-900 mb-4">
              Payment Terms & Process
            </h2>
            <p className="text-lg text-slate-600">Clear, transparent payment structure with no surprises</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Payment Schedule */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300 rounded-2xl p-10 shadow-lg"
            >
              <h3 className="text-2xl font-poppins font-bold text-slate-900 mb-10 flex items-center">
                <span className="text-4xl mr-3">💰</span>Payment Structure
              </h3>
              <div className="space-y-6">
                <div className="flex items-start relative pb-6">
                  <div className="bg-blue-600 text-white rounded-full w-14 h-14 flex items-center justify-center font-poppins font-bold mr-5 flex-shrink-0 shadow-lg">
                    1
                  </div>
                  <div className="flex-grow">
                    <p className="font-poppins font-bold text-slate-900 text-lg mb-2">50% Advance Payment</p>
                    <p className="text-slate-700 font-roboto text-sm leading-relaxed">Secure your project and begin development immediately</p>
                  </div>
                  <div className="absolute left-7 top-16 w-1 h-8 bg-blue-300"></div>
                </div>
                <div className="flex items-start pl-5">
                  <div className="bg-blue-600 text-white rounded-full w-14 h-14 flex items-center justify-center font-poppins font-bold mr-5 flex-shrink-0 shadow-lg">
                    2
                  </div>
                  <div className="flex-grow">
                    <p className="font-poppins font-bold text-slate-900 text-lg mb-2">50% Before Delivery</p>
                    <p className="text-slate-700 font-roboto text-sm leading-relaxed">Final payment before your website/app goes live</p>
                  </div>
                </div>
              </div>
              <div className="mt-10 pt-8 border-t-2 border-blue-300 bg-blue-50 rounded-lg p-5">
                <p className="text-sm text-slate-800 font-roboto leading-relaxed">
                  <span className="block font-poppins font-bold text-slate-900 mb-2">🚀 How it Works:</span>
                  Your dedicated development team starts immediately after advance payment. You'll receive regular updates and progress reports throughout the project.
                </p>
              </div>
            </motion.div>

            {/* Important Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-green-50 to-emerald-100 border-2 border-green-400 rounded-2xl p-10 shadow-lg"
            >
              <h3 className="text-2xl font-poppins font-bold text-slate-900 mb-8 flex items-center">
                <span className="text-4xl mr-3">✨</span>What's Included
              </h3>
              <ul className="space-y-4">
                {[
                  'Development starts after advance payment',
                  '1 year of free hosting included',
                  'Domain support for .com.np sites',
                  'Yearly renewal at transparent rates',
                  '1 year of free support & maintenance',
                  'Unlimited revisions during project',
                  'Mobile-responsive on all devices',
                  'Built-in SEO optimization',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start font-roboto text-slate-800 leading-relaxed">
                    <span className="text-green-600 font-bold mr-4 text-xl flex-shrink-0">✓</span>
                    <span className="pt-0.5">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-slate-50 via-white to-blue-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-center text-slate-900 mb-16">
            Pricing FAQs
          </h2>

          <div className="space-y-4">
            {[
              {
                q: 'Can I customize any package?',
                a: 'Absolutely! All packages can be customized. The prices shown are starting points. Let\'s discuss your specific needs during a free consultation.',
              },
              {
                q: 'Do you offer discounts for multiple projects?',
                a: 'Yes, we offer special pricing for multiple projects or bundle deals. Contact us to discuss your requirements.',
              },
              {
                q: 'What if I want to extend support after 1 year?',
                a: 'Support packages are available at NPR 5,000-10,000/year. We can also create custom support plans based on your needs.',
              },
              {
                q: 'Are there any hidden charges?',
                a: 'Never! What you see is what you pay. All costs (hosting, domain, support) are clearly mentioned. Work starts only after you agree to the pricing.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept Bank Transfers, Khalti, eSewa, and other digital payment methods popular in Nepal.',
              },
            ].map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white border border-slate-200 rounded-lg p-6 hover:border-blue-300 hover:shadow-md transition-all"
              >
                <details className="group cursor-pointer">
                  <summary className="flex items-center justify-between font-poppins font-bold text-slate-900 hover:text-blue-600 transition-colors">
                    {faq.q}
                    <span className="ml-4 text-blue-600 group-open:rotate-180 transition-transform">+</span>
                  </summary>
                  <p className="mt-4 text-slate-600 font-roboto leading-relaxed">{faq.a}</p>
                </details>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold mb-3 leading-tight"
          >
            Ready for Your Next Project?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-base md:text-lg font-roboto text-blue-50 mb-6 max-w-3xl mx-auto leading-relaxed"
          >
            Let's discuss your project requirements and find the perfect package for your needs. Get a free consultation today!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-5 justify-center"
          >
            <Link
              to="/contact"
              className="bg-white hover:bg-blue-50 text-slate-900 px-10 py-4 rounded-lg font-poppins font-bold text-lg transition-all duration-300 inline-block shadow-xl hover:shadow-2xl"
            >
              Free Consultation
            </Link>
            <a
              href="https://wa.me/9779743568595"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-10 py-4 rounded-lg font-poppins font-bold text-lg transition-all duration-300 inline-block shadow-xl hover:shadow-2xl"
            >
              <span>💬</span> Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
