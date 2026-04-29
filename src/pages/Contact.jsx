import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    emailjs.init('o0y70ScnZ9mjlqpWZ');
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await emailjs.send('service_zdo4z3m', 'vo84xfr', {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
      });
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError('Failed to send message. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white via-blue-50 to-slate-100 text-slate-900 py-14 md:py-16 relative overflow-hidden border-b border-slate-200">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute -bottom-40 right-20 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-poppins font-bold mb-6 leading-tight">
              Get in Touch
            </h1>
            <p className="text-xl font-roboto max-w-3xl mx-auto text-slate-600 leading-relaxed">
              Ready to start your digital journey? We'd love to hear about your project. Get a free consultation from our team today!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-100 via-blue-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Contact Info Cards */}
            {[
              {
                icon: '📱',
                title: 'Phone',
                content: '+977 9743568595',
                link: 'tel:+9779743568595',
              },
              {
                icon: '📧',
                title: 'Email',
                content: 'info@codepeaknepal.com',
                link: 'mailto:info@codepeaknepal.com',
              },
              {
                icon: '💬',
                title: 'WhatsApp',
                content: 'Chat instantly',
                link: 'https://wa.me/9779743568595',
              },
            ].map((contact, idx) => (
              <motion.a
                key={idx}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className={`p-8 rounded-xl shadow-sm text-center transition-all group ${
                  contact.title === 'WhatsApp'
                    ? 'bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300 hover:border-green-500 hover:shadow-xl'
                    : 'bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-lg'
                }`}
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{contact.icon}</div>
                <h3 className={`text-lg font-poppins font-bold mb-2 ${
                  contact.title === 'WhatsApp'
                    ? 'text-green-700 group-hover:text-green-800'
                    : 'text-slate-900 group-hover:text-blue-600'
                } transition-colors`}>{contact.title}</h3>
                <p className={`font-roboto font-semibold ${
                  contact.title === 'WhatsApp'
                    ? 'text-green-600 group-hover:text-green-700'
                    : 'text-slate-600 group-hover:text-blue-600'
                } transition-colors`}>{contact.content}</p>
              </motion.a>
            ))}
          </div>

          {/* Contact Form & Map */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 border border-slate-200 rounded-xl p-8 shadow-md"
            >
              <h2 className="text-2xl font-poppins font-bold text-slate-900 mb-2">Send us a Message</h2>
              <p className="text-slate-600 font-roboto mb-6">We'll respond within 24 hours</p>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-emerald-100 border border-emerald-300 text-emerald-700 rounded-lg font-roboto"
                >
                  ✓ Message sent successfully! We'll get back to you soon.
                </motion.div>
              )}

              {error && (
                <div className="mb-6 p-4 bg-red-100 border border-red-300 text-red-700 rounded-lg font-roboto">
                  ⚠️ {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-slate-900 font-poppins font-semibold mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg font-roboto bg-white text-slate-900 focus:border-blue-500 focus:outline-none transition-colors placeholder-slate-500"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-slate-900 font-poppins font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg font-roboto bg-white text-slate-900 focus:border-blue-500 focus:outline-none transition-colors placeholder-slate-500"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-slate-900 font-poppins font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg font-roboto bg-white text-slate-900 focus:border-blue-500 focus:outline-none transition-colors placeholder-slate-500"
                    placeholder="+977 98XXXXXXXX"
                  />
                </div>

                <div>
                  <label className="block text-slate-900 font-poppins font-semibold mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg font-roboto bg-white text-slate-900 focus:border-blue-500 focus:outline-none transition-colors placeholder-slate-500"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label className="block text-slate-900 font-poppins font-semibold mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg font-roboto bg-white text-slate-900 focus:border-blue-500 focus:outline-none transition-colors resize-none placeholder-slate-500"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-poppins font-semibold transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </motion.button>
              </form>
            </motion.div>

            {/* Info & Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Location Card */}
              <div className="bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-lg p-8 rounded-xl transition-all">
                <h3 className="text-2xl font-poppins font-bold text-slate-900 mb-4">📍 Our Location</h3>
                <p className="text-slate-600 font-roboto mb-4 leading-relaxed">
                  CodePeak Nepal
                  <br />
                  Kathmandu, Nepal
                  <br />
                  <span className="text-sm mt-2 block">Based in the heart of Kathmandu's tech hub</span>
                </p>
                <div className="bg-gradient-to-br from-blue-100 to-blue-50 h-48 rounded-lg flex items-center justify-center border border-blue-200">
                  <div className="text-center">
                    <p className="text-4xl mb-2">📍</p>
                    <p className="text-slate-700 font-roboto font-semibold">Kathmandu, Nepal</p>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-lg p-8 rounded-xl transition-all">
                <h3 className="text-2xl font-poppins font-bold text-slate-900 mb-6">⏰ Business Hours</h3>
                <div className="space-y-3 font-roboto text-slate-600">
                  <div className="flex justify-between pb-3 border-b border-slate-200">
                    <span className="font-semibold text-slate-900">Monday - Friday:</span>
                    <span className="text-blue-600 font-semibold">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between pb-3 border-b border-slate-200">
                    <span className="font-semibold text-slate-900">Saturday:</span>
                    <span className="text-blue-600 font-semibold">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-900">Sunday:</span>
                    <span className="text-slate-500">Closed</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-4 pt-4 border-t border-slate-200">Response time within 24 hours on business days</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-blue-50 via-slate-50 to-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-center text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-center text-slate-600 font-roboto mb-16">Quick answers to common questions about our services</p>

          <div className="space-y-4">
            {[
              {
                q: 'How long does it take to develop a website?',
                a: 'Depending on the complexity, websites take 7-20 days. Simple projects typically complete in 7-10 days, while more complex sites with custom features take 15-20 days. We provide faster delivery than industry standard.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept bank transfers, Khalti, eSewa, and other digital payment methods popular in Nepal. We require 50% advance to secure your project and 50% before launch.',
              },
              {
                q: 'Do you provide hosting and domain?',
                a: 'Yes! 1 year of premium hosting is included in all our packages. We help with domain registration, setup, and configuration. Your site is hosted on reliable servers with 99.9% uptime guarantee.',
              },
              {
                q: 'What is included in "12 months free support"?',
                a: 'Free support includes bug fixes, minor updates, security patches, plugin updates, technical assistance, and consultation for 1 year after launch. After that, affordable support packages are available.',
              },
              {
                q: 'Can I request changes after the website is completed?',
                a: 'Absolutely! During development, you get unlimited revisions. After launch, minor updates are included in your support package. Major redesigns are quoted separately.',
              },
              {
                q: 'Is my website secure?',
                a: 'Yes! All our websites come with SSL certificates, regular security updates, daily backups, and protection against common vulnerabilities. We follow industry best practices for web security.',
              },
            ].map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white border border-slate-200 hover:border-blue-300 p-6 rounded-lg transition-all"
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
    </div>
  );
};

export default Contact;
