import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AnimatedCard from '../components/AnimatedCard';
import { getPortfolio } from '../utils/api';

const Portfolio = () => {
  const [portfolio, setPortfolio] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const data = await getPortfolio();
        setPortfolio(data);
      } catch (error) {
        console.error('Error fetching portfolio:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, []);

  const categories = ['All', 'Website', 'E-commerce', 'Mobile App', 'Education'];
  const filteredPortfolio =
    selectedCategory === 'All' ? portfolio : portfolio.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 via-blue-50 to-white">
      {/* Hero Section */}
      <section className="bg-transparent text-slate-900 py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-poppins font-bold mb-6 leading-tight">
              Our Portfolio
            </h1>
            <p className="text-xl font-roboto max-w-3xl mx-auto text-slate-600 leading-relaxed">
              Showcase of our recent projects and client success stories
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-16 md:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex justify-center gap-2 md:gap-4 mb-16 flex-wrap">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 md:px-6 py-2 md:py-3 rounded-lg font-poppins font-semibold transition-all text-sm md:text-base ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-primary to-secondary text-white'
                    : 'bg-white text-dark border-2 border-primary'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          {/* Portfolio Grid */}
          {loading ? (
            <div className="text-center py-12">Loading portfolio...</div>
          ) : filteredPortfolio.length === 0 ? (
            <div className="text-center py-12 text-gray-600">
              <p className="text-lg font-roboto">No projects found in this category</p>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPortfolio.map((item, idx) => (
                <AnimatedCard key={item.id} delay={idx * 0.1} className="bg-white overflow-hidden">
                  <div className="relative bg-gradient-to-br from-primary to-secondary h-40 flex items-center justify-center text-white text-4xl">
                    {item.category === 'Website' && '🌐'}
                    {item.category === 'E-commerce' && '🛒'}
                    {item.category === 'Mobile App' && '📱'}
                    {item.category === 'Education' && '📚'}
                    {!['Website', 'E-commerce', 'Mobile App', 'Education'].includes(item.category) && '🚀'}
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-poppins font-bold text-dark flex-grow">{item.title}</h3>
                      <span className="text-xs bg-primary text-white px-3 py-1 rounded-full ml-2">
                        {item.category}
                      </span>
                    </div>

                    <p className="text-sm text-gray-600 font-roboto mb-3 line-clamp-2">{item.description}</p>

                    {item.client_name && (
                      <p className="text-sm font-poppins font-semibold text-primary mb-3">
                        👤 {item.client_name}
                      </p>
                    )}

                    {item.technologies && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.technologies.slice(0, 3).map((tech, tidx) => (
                          <span key={tidx} className="text-xs bg-secondary bg-opacity-20 text-secondary px-2 py-1 rounded">
                            {tech}
                          </span>
                        ))}
                        {item.technologies?.length > 3 && (
                          <span className="text-xs text-gray-600">+{item.technologies.length - 3} more</span>
                        )}
                      </div>
                    )}

                    {item.live_url && (
                      <motion.a
                        href={item.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-block text-primary font-poppins font-semibold hover:underline text-sm"
                      >
                        View Project →
                      </motion.a>
                    )}
                  </div>
                </AnimatedCard>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-center text-dark mb-16">
            Our Track Record
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { num: '3+', label: 'Projects Delivered' },
              { num: '3+', label: 'Happy Clients' },
              { num: '100%', label: 'Client Satisfaction' },
              { num: '5+', label: 'Years Experience' },
            ].map((stat, idx) => (
              <AnimatedCard key={idx} delay={idx * 0.1} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 text-center">
                <p className="text-4xl font-poppins font-bold text-primary mb-2">{stat.num}</p>
                <p className="font-roboto text-gray-700">{stat.label}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-transparent text-slate-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-poppins font-bold mb-6"
          >
            Want to be part of our success stories?
          </motion.h2>
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-poppins font-semibold hover:shadow-xl transition-shadow inline-block"
          >
            Start Your Project Today
          </motion.a>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
