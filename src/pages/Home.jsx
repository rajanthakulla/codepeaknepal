import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedButton from '../components/AnimatedButton';
import AnimatedCard from '../components/AnimatedCard';
import { getServices, getPricing, getPortfolio } from '../utils/api';

// Counter animation component
const CounterNumber = ({ target, isVisible, duration = 2 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const numericTarget = parseInt(target.toString().replace(/\D/g, ''));
    let start = 0;
    const increment = numericTarget / (duration * 60); // 60 frames per second
    const timer = setInterval(() => {
      start += increment;
      if (start >= numericTarget) {
        setCount(numericTarget);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, target, duration]);

  // Extract the suffix (e.g., "+", "%")
  const suffix = target.toString().replace(/\d/g, '').replace(/\./g, '');
  const displayNumber = target.toString().includes('.') ? count / 10 : count;

  return (
    <span>
      {displayNumber}
      {suffix}
    </span>
  );
};

const Home = () => {
  const [services, setServices] = useState([]);
  const [pricing, setPricing] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesData, pricingData, portfolioData] = await Promise.all([
          getServices(),
          getPricing(),
          getPortfolio(),
        ]);
        
        // Ensure Management & AI services are always shown on Home
        const homeServices = servicesData.length > 0 ? servicesData : [
          { 
            id: 1, 
            name: 'Management Softwares', 
            description: 'Custom ERP solutions for Hostels, Schools, and Businesses including staff, students, and results management.',
            features: ['Hostel Management', 'School Management', 'Staff & Student Records', 'Result Systems'] 
          },
          { 
            id: 2, 
            name: 'AI Products', 
            description: 'Smart AI integrations and products for your websites and mobile applications to automate workflows.',
            features: ['AI Chatbots', 'Workflow Automation', 'Smart Analytics', 'App Integration']
          },
          { 
            id: 3, 
            name: 'Business Websites', 
            description: 'Modern, fast & SEO-friendly websites tailor-made for your brand growth.',
            features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Admin Panel']
          },
          { 
            id: 4, 
            name: 'Mobile Applications', 
            description: 'Android & iOS apps seamlessly integrated with your business management tools.',
            features: ['Cross-platform', 'Cloud Backend', 'Push Notifications', 'Real-time Sync']
          }
        ];

        setServices(homeServices);
        setPricing(pricingData);
        setPortfolio(portfolioData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <div className="min-h-screen bg-white text-slate-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-white via-blue-50 to-cyan-50 text-slate-900 py-32 md:py-48 overflow-hidden border-b border-blue-100">
        {/* Animated background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
            animate={{ 
              x: [0, 50, 0],
              y: [0, -50, 0],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div 
            className="absolute -bottom-40 right-20 w-96 h-96 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
            animate={{ 
              x: [0, -50, 0],
              y: [0, 50, 0],
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div 
            className="absolute top-1/2 right-1/4 w-64 h-64 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
            animate={{ 
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 7, repeat: Infinity }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="inline-block mb-6"
            >
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-semibold font-poppins shadow-lg">
                ✨ Nepal's Premier Digital Agency
              </span>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-7xl font-poppins font-black mb-6 leading-tight bg-gradient-to-r from-slate-900 via-blue-800 to-cyan-700 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Management Softwares, AI Products & Professional Digital Solutions
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl font-roboto text-slate-700 mb-4 max-w-3xl mx-auto leading-relaxed font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              School & Hostel Management Systems, AI-Powered Websites & Mobile Apps
            </motion.p>
            
            <motion.p 
              className="text-lg md:text-xl font-roboto text-slate-600 mb-10 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              CodePeak Nepal delivers high-end Management Software, AI integrations, and premium digital solutions tailored to your needs. From comprehensive School and Hostel systems to cutting-edge AI products, we transform your vision into reality.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}>
                <Link to="/contact" className="relative inline-block group bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-8 py-4 rounded-lg font-poppins font-bold transition-all shadow-xl hover:shadow-2xl hover:shadow-blue-500/40">
                  <span className="relative z-10">Get Free Quote</span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover:opacity-100 rounded-lg"
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              </motion.div>
              
              <motion.a
                href="https://wa.me/9779743568595"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                className="inline-block bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-8 py-4 rounded-lg font-poppins font-bold transition-all shadow-xl hover:shadow-2xl hover:shadow-green-500/40"
              >
                💬 Chat on WhatsApp
              </motion.a>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-16"
            >
              <p className="text-sm text-slate-600 mb-2">Scroll to explore</p>
              <svg className="w-6 h-6 mx-auto text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 via-blue-600 to-cyan-600 text-white border-t border-blue-500 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-10">
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            onViewportEnter={() => setStatsVisible(true)}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
          >
            {[
              { number: '3+', label: 'Successful Projects', desc: 'Delivered across Nepal' },
              { number: '3+', label: 'Happy Clients', desc: 'Trust our expertise' },
              { number: '5+', label: 'Years Experience', desc: 'In digital solutions' },
              { number: '100%', label: 'Uptime Guaranteed', desc: 'Reliable hosting included' }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center group cursor-pointer"
              >
                <motion.div 
                  className="text-5xl md:text-6xl font-poppins font-black mb-3 group-hover:text-cyan-200 transition-colors"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: idx * 0.2 }}
                >
                  <CounterNumber target={stat.number} isVisible={statsVisible} duration={2} />
                </motion.div>
                <div className="text-xl font-poppins font-bold mb-2 group-hover:text-cyan-100 transition-colors">{stat.label}</div>
                <div className="text-blue-100 text-sm group-hover:text-cyan-100 transition-colors">{stat.desc}</div>
                
                {/* Underline animation */}
                <motion.div
                  className="h-1 bg-gradient-to-r from-cyan-300 to-white rounded-full mt-3 mx-auto"
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 + 0.3, duration: 0.8 }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20 md:py-28 bg-slate-50 relative overflow-hidden border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-8"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6 text-slate-900">Our Core Services</h2>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-4">Comprehensive digital solutions tailored to transform your business. From Management Software and AI Products to websites and mobile applications, we deliver results that matter.</p>
            <p className="text-base text-slate-500 font-roboto">Whether you're a school, hostel, or enterprise business, our team specializes in creating integrated, scalable solutions that streamline operations and drive growth.</p>
          </motion.div>

          {loading ? (
            <div className="text-center py-12 text-gray-400">Loading services...</div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {services.map((service) => (
                <AnimatedCard key={service.id} className="bg-white border border-slate-200 hover:border-blue-300 hover:shadow-xl p-8 transition-all group rounded-xl">
                  <div className="text-5xl mb-4 pointer-events-none select-none">
                    {service.name === 'Management Softwares' && '🏢'}
                    {service.name === 'AI Products' && '🤖'}
                    {service.name === 'AI Products & Integration' && '🤖'}
                    {service.name === 'Business Websites' && '🌐'}
                    {service.name === 'Mobile Applications' && '📱'}
                    {service.name === 'E-commerce Stores' && '🛒'}
                    {service.name === 'Website Maintenance' && '🔧'}
                    {!service.name.match(/(Management|AI|Business|Mobile|E-commerce|Maintenance)/) && '💼'}
                  </div>
                  <h3 className="text-xl font-poppins font-bold mb-3 text-slate-900 group-hover:text-blue-600 transition-colors">{service.name}</h3>
                  <p className="text-slate-600 font-roboto mb-4 leading-relaxed">{service.description}</p>
                  {service.features && service.features.length > 0 && (
                    <ul className="space-y-2 mb-6">
                      {service.features.slice(0, 4).map((feature, idx) => (
                        <li key={idx} className="text-sm text-slate-500 font-roboto flex items-start"><span className="text-blue-600 mr-2 font-bold">✓</span>{feature}</li>
                      ))}
                    </ul>
                  )}
                  <Link to="/services" className="text-blue-600 hover:text-blue-700 font-poppins text-sm font-semibold transition-colors inline-flex items-center">
                    Learn More <span className="ml-2">→</span>
                  </Link>
                </AnimatedCard>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Service Details Section */}
      <section className="py-20 md:py-28 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6 text-slate-900">What Each Service Includes</h2>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">Detailed breakdowns of what you get with each digital solution, designed to help you understand the full scope of our offerings.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Management Softwares */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-8 hover:shadow-lg transition-all"
            >
              <div className="text-5xl mb-4">🏢</div>
              <h3 className="text-2xl font-poppins font-bold text-slate-900 mb-4">Management Softwares</h3>
              <p className="text-slate-600 font-roboto mb-6">Custom-built ERP and management systems tailored to your specific business needs.</p>
              <ul className="space-y-3">
                <li className="flex items-start text-slate-700"><span className="text-amber-600 mr-3 font-bold">✓</span><span><strong>Hostel Management:</strong> Room allocation, fee tracking, inventory management</span></li>
                <li className="flex items-start text-slate-700"><span className="text-amber-600 mr-3 font-bold">✓</span><span><strong>School Management:</strong> Student lifecycle, staff payroll, automated result systems</span></li>
                <li className="flex items-start text-slate-700"><span className="text-amber-600 mr-3 font-bold">✓</span><span><strong>Real-time Dashboards:</strong> Analytics, reporting, and performance tracking</span></li>
                <li className="flex items-start text-slate-700"><span className="text-amber-600 mr-3 font-bold">✓</span><span><strong>Role-based Access:</strong> Secure permission management for different users</span></li>
                <li className="flex items-start text-slate-700"><span className="text-amber-600 mr-3 font-bold">✓</span><span><strong>Training & Support:</strong> Full team training and 12 months free support</span></li>
              </ul>
            </motion.div>

            {/* AI Products & Integration */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-8 hover:shadow-lg transition-all"
            >
              <div className="text-5xl mb-4">🤖</div>
              <h3 className="text-2xl font-poppins font-bold text-slate-900 mb-4">AI Products & Integration</h3>
              <p className="text-slate-600 font-roboto mb-6">Intelligent automation and AI-powered solutions for your digital ecosystem.</p>
              <ul className="space-y-3">
                <li className="flex items-start text-slate-700"><span className="text-emerald-600 mr-3 font-bold">✓</span><span><strong>Smart Chatbots:</strong> 24/7 customer support with OpenAI/Gemini integration</span></li>
                <li className="flex items-start text-slate-700"><span className="text-emerald-600 mr-3 font-bold">✓</span><span><strong>Workflow Automation:</strong> Reduce manual tasks and improve efficiency</span></li>
                <li className="flex items-start text-slate-700"><span className="text-emerald-600 mr-3 font-bold">✓</span><span><strong>Predictive Analytics:</strong> Data-driven insights for better decision making</span></li>
                <li className="flex items-start text-slate-700"><span className="text-emerald-600 mr-3 font-bold">✓</span><span><strong>Content Generation:</strong> AI-powered content creation tools</span></li>
                <li className="flex items-start text-slate-700"><span className="text-emerald-600 mr-3 font-bold">✓</span><span><strong>Seamless Integration:</strong> Works with your existing systems and platforms</span></li>
              </ul>
            </motion.div>

            {/* Business Websites */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-2xl p-8 hover:shadow-lg transition-all"
            >
              <div className="text-5xl mb-4">🌐</div>
              <h3 className="text-2xl font-poppins font-bold text-slate-900 mb-4">Business Websites</h3>
              <p className="text-slate-600 font-roboto mb-6">Modern, fast, and conversion-focused websites that represent your brand.</p>
              <ul className="space-y-3">
                <li className="flex items-start text-slate-700"><span className="text-blue-600 mr-3 font-bold">✓</span><span><strong>Responsive Design:</strong> Perfect on mobile, tablet, and desktop</span></li>
                <li className="flex items-start text-slate-700"><span className="text-blue-600 mr-3 font-bold">✓</span><span><strong>SEO Optimization:</strong> Built for search engines from day one</span></li>
                <li className="flex items-start text-slate-700"><span className="text-blue-600 mr-3 font-bold">✓</span><span><strong>Lightning Fast:</strong> Optimized performance and speed</span></li>
                <li className="flex items-start text-slate-700"><span className="text-blue-600 mr-3 font-bold">✓</span><span><strong>Admin Panel:</strong> Easy content management system</span></li>
                <li className="flex items-start text-slate-700"><span className="text-blue-600 mr-3 font-bold">✓</span><span><strong>Security & Hosting:</strong> SSL certificate and 1 year premium hosting included</span></li>
              </ul>
            </motion.div>

            {/* Mobile Applications */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-8 hover:shadow-lg transition-all"
            >
              <div className="text-5xl mb-4">📱</div>
              <h3 className="text-2xl font-poppins font-bold text-slate-900 mb-4">Mobile Applications</h3>
              <p className="text-slate-600 font-roboto mb-6">Native iOS and Android apps with seamless performance and user experience.</p>
              <ul className="space-y-3">
                <li className="flex items-start text-slate-700"><span className="text-indigo-600 mr-3 font-bold">✓</span><span><strong>Cross-Platform:</strong> iOS and Android from a single codebase</span></li>
                <li className="flex items-start text-slate-700"><span className="text-indigo-600 mr-3 font-bold">✓</span><span><strong>Push Notifications:</strong> Real-time engagement with users</span></li>
                <li className="flex items-start text-slate-700"><span className="text-indigo-600 mr-3 font-bold">✓</span><span><strong>Offline Sync:</strong> Works even without internet connection</span></li>
                <li className="flex items-start text-slate-700"><span className="text-indigo-600 mr-3 font-bold">✓</span><span><strong>Cloud Backend:</strong> Secure data storage and synchronization</span></li>
                <li className="flex items-start text-slate-700"><span className="text-indigo-600 mr-3 font-bold">✓</span><span><strong>App Store Launch:</strong> Help with submission to Apple App Store and Google Play</span></li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-28 bg-white border-t border-blue-100 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-40 -mt-40"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-poppins font-black mb-4 bg-gradient-to-r from-slate-900 to-blue-600 bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Why Choose CodePeak Nepal
            </motion.h2>
            <motion.p 
              className="text-lg text-slate-600 font-roboto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              We combine technical expertise with personalized service to deliver exceptional results
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '💰', title: 'Affordable Pricing', desc: 'Professional quality solutions at rates that work for your budget. No hidden costs or surprise fees.' },
              { icon: '⚡', title: 'Fast Turnaround', desc: 'Projects delivered in 7-20 days depending on complexity, with no compromise on quality.' },
              { icon: '🎁', title: 'Lifetime Support', desc: 'Free maintenance and support for 12 months, plus priority assistance for updates and fixes.' },
              { icon: '👥', title: 'Dedicated Team', desc: 'Your own project manager and technical lead committed to your project from start to finish.' },
              { icon: '📱', title: 'Mobile-First Design', desc: 'Fully responsive websites and apps that look stunning on phones, tablets, and desktops.' },
              { icon: '🔍', title: 'SEO & Marketing Ready', desc: 'Built with search engines in mind, including optimization best practices for visibility.' },
            ].map((item, idx) => (
              <AnimatedCard key={idx} delay={idx * 0.08} className="bg-gradient-to-br from-white to-blue-50/30 border border-blue-100 hover:border-blue-300 p-8 transition-all group rounded-2xl">
                <div 
                  className="mb-4 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl leading-none overflow-hidden pointer-events-none select-none shrink-0"
                >
                  {item.icon}
                </div>
                <h3 className="text-xl font-poppins font-bold mb-3 text-slate-900 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                <p className="text-slate-600 font-roboto text-sm leading-relaxed group-hover:text-slate-700 transition-colors">{item.desc}</p>
                
                {/* Gradient line on hover */}
                <motion.div
                  className="h-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full mt-4"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.4 }}
                />
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-28 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-4 text-slate-900">Our Simple Process</h2>
            <p className="text-lg text-slate-600">From your first contact to project launch, we keep you informed every step of the way with regular updates and feedback sessions.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {['📞 Contact Us', '💭 Requirements', '🎨 Design', '⚙️ Development', '🚀 Launch'].map(
              (step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative"
                >
                  <div className="bg-white border border-slate-200 hover:border-slate-300 hover:shadow-lg p-6 rounded-xl text-center transition-all duration-300 group">
                    <p className="text-2xl mb-2 group-hover:scale-125 transition-transform">{step.split(' ')[0]}</p>
                    <p className="font-poppins font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{step.split(' ').slice(1).join(' ')}</p>
                  </div>
                  {idx < 4 && (
                    <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-blue-500"></div>
                  )}
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-28 bg-white border-t border-blue-100 relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute left-0 top-1/2 w-96 h-96 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -ml-40"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-poppins font-black mb-4 bg-gradient-to-r from-slate-900 to-blue-600 bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              What Our Clients Say
            </motion.h2>
            <motion.p 
              className="text-lg text-slate-600 font-roboto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Real feedback from businesses we've helped succeed online
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              { name: 'Rajesh Paudel', company: 'Fashion Nepal Ltd', rating: 5, text: 'CodePeak Nepal transformed our online presence. Their team was professional, responsive, and delivered exactly what we needed within budget.' },
              { name: 'Priya Sharma', company: 'Tech Startup Kathmandu', rating: 5, text: 'Outstanding work! The mobile app they built has exceeded our expectations. The support team is always available to help with updates.' },
              { name: 'Ahmed Khan', company: 'E-commerce Hub', rating: 5, text: 'Best investment for our business. The website is fast, beautiful, and has significantly improved our online sales. Highly recommended!' }
            ].map((testimonial, idx) => (
              <AnimatedCard key={idx} className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 hover:border-blue-300 p-8 transition-all rounded-2xl group" delay={idx * 0.1}>
                <div 
                  className="flex items-center mb-4"
                >
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span 
                      key={i} 
                      className="text-yellow-400 text-lg"
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-slate-700 font-roboto mb-6 leading-relaxed italic text-lg group-hover:text-slate-900 transition-colors">\"{testimonial.text}\"</p>
                <motion.div 
                  className="border-t border-blue-200 pt-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <p className="font-poppins font-bold text-slate-900 text-lg">{testimonial.name}</p>
                  <p className="text-sm text-slate-600 font-roboto group-hover:text-blue-600 transition-colors">{testimonial.company}</p>
                </motion.div>
              </AnimatedCard>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio Preview */}
      {portfolio.length > 0 && (
        <section className="py-20 md:py-28 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-4 text-slate-900">Featured Projects</h2>
              <p className="text-lg text-slate-600">Explore our recent work and the digital solutions we've created for businesses like yours</p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {portfolio.slice(0, 4).map((item) => (
                <AnimatedCard key={item.id} className="bg-white border border-slate-200 hover:border-blue-300 hover:shadow-xl p-8 transition-all group rounded-xl overflow-hidden">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-xs text-white font-roboto font-semibold uppercase tracking-wide bg-blue-600 px-3 py-1 rounded-full">{item.category}</p>
                  </div>
                  <h3 className="text-xl font-poppins font-bold mb-3 text-slate-900 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                  <p className="text-slate-600 font-roboto text-sm mb-5 leading-relaxed">{item.description}</p>
                  {item.technologies && item.technologies.length > 0 && (
                    <div className="mb-5 pb-5 border-t border-slate-200 pt-5">
                      <p className="text-xs font-poppins font-bold text-slate-700 mb-3 uppercase tracking-wide">Technologies Used</p>
                      <div className="flex flex-wrap gap-2">
                        {item.technologies.slice(0, 4).map((tech, idx) => (
                          <span key={idx} className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded font-roboto font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <a href="#" className="text-blue-600 hover:text-blue-700 font-poppins text-sm font-semibold transition-colors inline-flex items-center">
                    View Case Study <span className="ml-2">→</span>
                  </a>
                </AnimatedCard>
              ))}
            </motion.div>

            <div className="text-center mt-12">
              <Link to="/portfolio" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-poppins font-semibold transition-colors inline-block">
                View All Projects
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <section className="py-20 md:py-28 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-4 text-slate-900">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-600">Have questions? We've got answers to help you make an informed decision</p>
          </motion.div>

          <div className="space-y-4">
            {[
              { q: 'How long does a typical project take?', a: 'Project timelines vary based on complexity. Simple websites take 7-10 days, standard projects 15-20 days, and complex applications may take 4-8 weeks. We provide detailed timelines during the planning phase.' },
              { q: 'Do you provide post-launch support?', a: 'Yes! Every project includes 12 months of free maintenance and support. After that, we offer affordable support packages to keep your site running smoothly.' },
              { q: 'What if I need to make changes after launch?', a: 'We provide unlimited revisions during development. Post-launch, minor changes are included in your support package. Major updates are quoted separately.' },
              { q: 'Is my data secure with you?', a: 'Absolutely. We use enterprise-grade security, SSL certificates, regular backups, and follow industry best practices to protect your data.' },
              { q: 'Do you handle hosting and domain?', a: 'Yes, we can provide hosting recommendations and handle domain setup for you. We also offer managed hosting solutions for complete peace of mind.' },
              { q: 'Can you help with digital marketing?', a: 'Yes! Beyond building your site, we offer SEO optimization, social media integration, and can connect you with digital marketing experts in our network.' }
            ].map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-slate-50 border border-slate-200 rounded-lg p-6 hover:border-blue-300 hover:shadow-md transition-all"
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

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 text-white border-t border-blue-500 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-1/2 left-1/4 w-64 h-64 bg-white/5 rounded-full mix-blend-screen filter blur-3xl"
            animate={{ x: [0, 50, 0], y: [0, 100, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-300/10 rounded-full mix-blend-screen filter blur-3xl"
            animate={{ x: [0, -50, 0], y: [0, -100, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 40, scale: 0.8 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-poppins font-black mb-6 leading-tight"
          >
            Ready to Transform Your Business Today?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-xl font-roboto text-blue-50 mb-4 max-w-2xl mx-auto leading-relaxed"
          >
            Get a free consultation with our team. Let's discuss your vision and create a roadmap for success.
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-lg text-blue-100 mb-10"
          >
            No obligation. No hidden fees. Just honest conversations about your digital future.
          </motion.p>
          
          {/* Floating elements */}
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mb-8 text-center"
          >
            <motion.div
              className="inline-block bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
            >
              <p className="text-white font-poppins font-semibold text-sm">⬇ Limited Time Offer ⬇</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}>
              <Link 
                to="/contact" 
                className="relative inline-flex items-center justify-center w-full sm:w-[320px] group bg-white hover:bg-blue-50 text-blue-600 px-10 py-4 rounded-lg font-poppins font-bold transition-all shadow-2xl hover:shadow-3xl hover:shadow-blue-900/50 overflow-hidden focus:outline-none focus:ring-0"
              >
                <span className="relative z-10">Schedule Free Consultation</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-100 to-cyan-100 opacity-0 group-hover:opacity-100"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 100 }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            </motion.div>

            <motion.a 
              href="https://wa.me/9779743568595" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className="inline-flex items-center justify-center w-full sm:w-[320px] bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white px-10 py-4 rounded-lg font-poppins font-bold transition-all shadow-2xl hover:shadow-3xl hover:shadow-green-900/50 focus:outline-none focus:ring-0"
            >
              💬 Chat on WhatsApp
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
