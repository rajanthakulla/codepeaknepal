import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AnimatedCard from '../components/AnimatedCard';
import { getServices } from '../utils/api';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getServices();
        const extendedServices = [
          ...data,
          ...([
            { id: 'custom-1', name: 'Management Softwares', description: 'Custom ERP and management solutions.' },
            { id: 'custom-2', name: 'AI Products & Integration', description: 'Cutting-edge AI solutions.' },
            { id: 'custom-3', name: 'Business Websites', description: 'Modern and responsive websites.' },
            { id: 'custom-4', name: 'Mobile Applications', description: 'Android and iOS app development.' }
          ].filter(s => !data.some(dbS => dbS.name === s.name)))
        ];
        // Order them: Websites, Apps, Management, AI, others
        const order = ['Business Websites', 'Mobile Applications', 'Management Softwares', 'AI Products & Integration'];
        const sorted = [...extendedServices].sort((a, b) => {
          const indexA = order.indexOf(a.name);
          const indexB = order.indexOf(b.name);
          if (indexA !== -1 && indexB !== -1) return indexA - indexB;
          if (indexA !== -1) return -1;
          if (indexB !== -1) return 1;
          return 0;
        });
        setServices(sorted);
      } catch (error) {
        console.error('Error fetching services:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const serviceDetails = {
    'Business Websites': {
      icon: '🌐',
      fullDesc: 'We build high-performance, SEO-optimized business websites that serve as your 24/7 digital storefront. From landing pages to complex corporate portals, we focus on conversion-centric design and blazing fast speed.',
      features: ['Conversion-Focused Design', 'Advanced SEO Optimization', 'Blazing Fast Performance', 'Scalable Cloud Hosting', 'Easy-to-use CMS Content Management', 'Interactive User Interfaces'],
      gradient: 'from-blue-500 to-cyan-500'
    },
    'Mobile Applications': {
      icon: '📱',
      fullDesc: 'We craft intuitive and powerful mobile experiences for iOS and Android. Our apps are built with modern frameworks like React Native and Flutter, ensuring high performance and a native feel while maintaining a single codebase.',
      features: ['Cross-Platform Efficiency', 'Seamless App Store Deployment', 'Real-time Push Notifications', 'Offline Data Synchronization', 'Biometric Security (FaceID/Fingerprint)', 'Third-party API Integrations'],
      gradient: 'from-indigo-500 to-purple-500'
    },
    'Management Softwares': {
      icon: '🏢',
      fullDesc: 'Transform your operations with custom-built ERP and Management Systems. We specialize in Hostel Management (room allocation, fees, inventory) and School Management (student lifecycle, staff payroll, automated results).',
      features: ['Automated Result Generation', 'Student & Staff Lifecycle Management', 'Financial Tracking & Invoicing', 'Hostel Room & Mess Management', 'Real-time Reporting Dashboards', 'Role-based Access Control'],
      gradient: 'from-amber-500 to-orange-500'
    },
    'AI Products & Integration': {
      icon: '🤖',
      fullDesc: 'Bridge the gap between your data and intelligent action. We integrate cutting-edge AI features like OpenAI, Gemini, and custom LLMs into your current workflow to automate tasks and provide smart insights.',
      features: ['Intelligent Customer Support Bots', 'Predictive Data Analytics', 'Automated Content Generation', 'AI-Powered Workflow Automation', 'Strategic AI Integration Consulting', 'Smart Document Processing'],
      gradient: 'from-emerald-500 to-teal-500'
    },
    'E-commerce Stores': {
      icon: '🛒',
      fullDesc: 'Launch a professional online store with local and international payment integrations. We provide end-to-end e-commerce solutions that handle high traffic and provide a secure shopping experience.',
      features: ['Khalti, eSewa & COD Integration', 'Inventory & Stock Alerts', 'Secure Checkout Experience', 'Mobile-Responsive Shopping', 'Discount & Coupon Engine', 'Detailed Sales Analytics'],
      gradient: 'from-rose-500 to-pink-500'
    },
    'Website Maintenance': {
      icon: '🔧',
      fullDesc: 'Focus on your business while we handle the technical upkeep. Our maintenance plans ensure your digital assets are always updated, secure, and running at peak performance with regular backups.',
      features: ['Proactive Security Monitoring', 'Routine Database Backups', 'Framework & Plugin Updates', 'Performance & Speed Audits', 'Priority Bug Fixes & Support', 'Content Management Assistance'],
      gradient: 'from-slate-500 to-slate-700'
    },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Compact */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-slate-100 text-slate-900 py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-poppins font-black mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl font-roboto text-slate-600 max-w-3xl mx-auto leading-relaxed"
          >
            Comprehensive digital solutions including websites, mobile apps, management systems, and AI products
          </motion.p>
        </div>
      </section>

      {/* Why Choose Section - Compact */}
      <section className="pt-10 md:pt-12 pb-12 md:pb-16 bg-gradient-to-b from-slate-100 via-blue-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-poppins font-black text-slate-900 mb-3">What We Deliver</h2>
            <p className="text-lg font-roboto text-slate-600">Comprehensive digital solutions tailored to transform your business</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { 
                icon: '🌐', 
                title: 'Business Websites', 
                desc: 'Modern, responsive, and SEO-optimized websites that convert visitors into customers. Fast-loading and fully managed.' 
              },
              { 
                icon: '📱', 
                title: 'Mobile Applications', 
                desc: 'Native iOS & Android apps with seamless performance, push notifications, and offline capabilities.' 
              },
              { 
                icon: '🏢', 
                title: 'Management Softwares', 
                desc: 'Custom ERP solutions for schools, hostels, and businesses with automated workflows and real-time reporting.' 
              },
              { 
                icon: '🤖', 
                title: 'AI Products & Integration', 
                desc: 'Intelligent chatbots, automation, and AI-powered analytics integrated into your existing systems.' 
              },
              { 
                icon: '🛒', 
                title: 'E-commerce Stores', 
                desc: 'Complete online shopping platforms with payment integration, inventory management, and order tracking.' 
              },
              { 
                icon: '🔧', 
                title: 'Website Maintenance', 
                desc: 'Ongoing support, security updates, backups, and performance optimization with 24/7 monitoring.' 
              },
            ].map((item, idx) => (
              <AnimatedCard 
                key={idx} 
                delay={idx * 0.08} 
                className="bg-gradient-to-br from-slate-50 to-blue-50/30 border border-slate-200 hover:border-blue-400 hover:shadow-lg p-6 transition-all group rounded-2xl"
              >
                <div className="text-4xl mb-3 pointer-events-none select-none">{item.icon}</div>
                <h3 className="text-lg font-poppins font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                <p className="text-sm text-slate-600 font-roboto leading-relaxed group-hover:text-slate-700 transition-colors">{item.desc}</p>
                <motion.div
                  className="h-0.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full mt-3"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.4 }}
                />
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Compact */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-blue-50 via-slate-50 to-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-poppins font-black mb-4 text-slate-900"
          >
            Ready to Get Started?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg font-roboto text-slate-600 mb-8 max-w-2xl mx-auto"
          >
            Let's discuss which service is perfect for your business
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-poppins font-bold hover:shadow-xl transition-all inline-block"
            >
              Get Free Quote
            </motion.a>
            <motion.a
              href="https://wa.me/9779743568595"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-slate-200 text-slate-900 px-8 py-3 rounded-lg font-poppins font-bold hover:bg-slate-300 transition-all inline-block"
            >
              Chat Now
            </motion.a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
