import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCard from '../components/AnimatedCard';
import founderImage from '../assets/founder.png';
import designerImage from '../assets/designer.jpeg';
import supportImage from '../assets/support.jpeg';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 via-blue-50 to-white">
      {/* Hero Section */}
      <section className="bg-transparent text-slate-900 py-14 md:py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-poppins font-bold mb-6 leading-tight">
              About CodePeak Nepal
            </h1>
            <p className="text-xl font-roboto max-w-3xl mx-auto text-slate-600 leading-relaxed">
              Transforming businesses through affordable digital solutions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 md:py-24 bg-transparent">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-poppins font-bold text-slate-900 text-center mb-8">
                Our Story
              </h2>
              <p className="text-slate-600 font-roboto mb-4 leading-relaxed">
                CodePeak Nepal was founded with a clear vision: to democratize digital technology for Nepali businesses. We recognized that many organizations in Nepal were being left behind digitally, not because they didn't need digital solutions, but because they couldn't afford the premium prices charged by larger agencies.
              </p>
              <p className="text-slate-600 font-roboto mb-4 leading-relaxed">
                We started with a simple goal — to help schools, hostels, and businesses go digital with powerful Management Softwares and AI-driven tools without breaking their budgets. From humble beginnings, we've grown to serve 3+ clients across Nepal.
              </p>
              <p className="text-slate-600 font-roboto mb-4 leading-relaxed">
                Whether it's a comprehensive School Management system with staff and results tracking, or a Hostel management platform, we specialize in building integrated software that simplifies your operations.
              </p>
              <p className="text-slate-600 font-roboto leading-relaxed">
                Today, our expertise has expanded into AI Products and seamless integrations, ensuring your website and apps are not just beautiful, but intelligent and automated.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-center text-slate-900 mb-16">
            Our Mission & Vision
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedCard className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 hover:border-blue-400 hover:shadow-lg p-12 transition-all group rounded-xl">
              <div className="text-6xl mb-6 pointer-events-none select-none">🎯</div>
              <h3 className="text-2xl font-poppins font-bold text-slate-900 mb-4 group-hover:text-blue-700 transition-colors">Our Mission</h3>
              <p className="text-slate-700 font-roboto leading-relaxed">
                To make professional digital services affordable and accessible for every business in Nepal. We are committed to empowering organizations of all sizes—from single-person startups to growing enterprises—with world-class digital solutions at fair, transparent prices.
              </p>
            </AnimatedCard>

            <AnimatedCard className="bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-300 hover:border-slate-500 hover:shadow-lg p-12 transition-all group rounded-xl">
              <div className="text-6xl mb-6 pointer-events-none select-none">🚀</div>
              <h3 className="text-2xl font-poppins font-bold text-slate-900 mb-4 group-hover:text-slate-700 transition-colors">Our Vision</h3>
              <p className="text-slate-700 font-roboto leading-relaxed">
                To become the most trusted digital partner in Nepal. We aspire to be known for exceptional quality, unmatched affordability, and support that goes beyond expectations. Every day, we work to be the partner that empowers Nepali businesses to compete globally.
              </p>
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-center text-slate-900 mb-16">
            Our Core Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {[
              { value: 'Quality First', desc: 'We never compromise on quality. Every line of code is tested, every design is refined, and every project is delivered with pride.' },
              { value: 'Transparent Pricing', desc: 'No hidden fees, no surprise charges. What you see is what you pay. We believe in honest conversations about budget and deliverables.' },
              { value: 'Reliability at Scale', desc: 'Your website runs 24/7/365. We invest in robust infrastructure, 99.9% uptime guarantees, and proactive monitoring.' },
              { value: 'Innovation & Learning', desc: 'Technology moves fast. We stay ahead with continuous learning, using the latest best practices and modern tools in every project.' },
            ].map((item, idx) => (
              <AnimatedCard key={idx} delay={idx * 0.1} className="bg-white border border-slate-200 hover:border-blue-300 hover:shadow-lg p-8 transition-all group rounded-xl">
                <h3 className="text-xl font-poppins font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">{item.value}</h3>
                <p className="text-slate-600 font-roboto leading-relaxed">{item.desc}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-center text-slate-900 mb-4">
            Meet Our Expert Team
          </h2>
          <p className="text-center text-slate-600 font-roboto text-lg mb-16 max-w-2xl mx-auto">
            Passionate professionals dedicated to bringing your vision to life with excellence
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Rajan Thakulla', role: 'Founder & AI Engineer', exp: '3+ years experience', specialty: 'Mobile, Web and AI', image: founderImage, hasImage: true },
              { name: 'Akshat Mittal', role: 'Full Stack Developer', exp: '2+ years in Web Development', specialty: 'Web Development', image: designerImage, hasImage: true },
              { name: 'Ratik Rauniyar', role: 'Full Stack Developer', exp: '2+ years in Web Development', specialty: 'Web Development', image: supportImage, hasImage: true },
            ].map((member, idx) => (
              <AnimatedCard key={idx} className="bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-lg p-8 text-center transition-all rounded-xl">
                {member.hasImage ? (
                  <img src={member.image} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-6 object-cover object-center" />
                ) : (
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-6"></div>
                )}
                <h3 className="text-lg font-poppins font-bold text-slate-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-semibold font-roboto mb-4">{member.role}</p>
                <p className="text-slate-600 font-roboto text-sm mb-3">{member.exp}</p>
                <p className="text-slate-500 font-roboto text-xs italic">{member.specialty}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Clients Trust Us */}
      <section className="py-16 md:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-center text-slate-900 mb-16">
            Why Businesses Choose CodePeak Nepal
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: '📅', title: '12 Months Free Support', desc: 'Every project includes a full year of free maintenance, updates, and technical support. No surprises after launch.' },
              { icon: '💎', title: 'Quality-Price Balance', desc: 'Competitive pricing without quality compromise. We prove that premium work doesn\'t require premium prices.' },
              { icon: '⚡', title: 'Fast, Efficient Delivery', desc: 'Committed timelines: simple projects in 7-10 days, standard projects in 15-20 days. Professional planning, zero delays.' },
              { icon: '🤝', title: 'Partnership Approach', desc: 'You\'re not just a client number. Direct access to your project manager, regular updates, and open communication every step.' },
            ].map((item, idx) => (
              <AnimatedCard key={idx} delay={idx * 0.1} className="bg-white border border-slate-200 hover:border-blue-300 hover:shadow-lg p-8 transition-all group rounded-xl">
                <div className="text-5xl mb-4 pointer-events-none select-none">{item.icon}</div>
                <h3 className="text-xl font-poppins font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                <p className="text-slate-600 font-roboto leading-relaxed">{item.desc}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
