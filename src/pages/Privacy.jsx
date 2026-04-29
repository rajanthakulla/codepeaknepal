import React from 'react';
import { motion } from 'framer-motion';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white via-blue-50 to-slate-100 text-slate-900 py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-poppins font-bold leading-tight">
              Privacy Policy
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-100 via-blue-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="prose prose-lg max-w-none"
          >
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-poppins font-bold text-dark mb-4">Privacy & Data Protection</h2>
                <p className="text-gray-700 font-roboto leading-relaxed">
                  We respect your privacy. Any information shared with us will only be used for communication and project purposes. We do not sell or share client data with any third parties.
                </p>
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-poppins font-bold text-dark mb-3">Information We Collect</h3>
                <ul className="list-disc list-inside text-gray-700 font-roboto space-y-2">
                  <li>Contact information (name, email, phone, address)</li>
                  <li>Project details and requirements</li>
                  <li>Communication records</li>
                  <li>Payment information</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-poppins font-bold text-dark mb-3">How We Use Your Data</h3>
                <ul className="list-disc list-inside text-gray-700 font-roboto space-y-2">
                  <li>Project development and delivery</li>
                  <li>Communication about your project</li>
                  <li>Providing technical support</li>
                  <li>Sending important updates</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-poppins font-bold text-dark mb-3">Data Security</h3>
                <p className="text-gray-700 font-roboto leading-relaxed">
                  We take data security seriously and implement industry-standard measures to protect your information from unauthorized access, alteration, or disclosure.
                </p>
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-poppins font-bold text-dark mb-3">Your Rights</h3>
                <p className="text-gray-700 font-roboto leading-relaxed">
                  You have the right to access, modify, or delete your personal information at any time. Contact us for any data-related requests.
                </p>
              </div>

              <div className="bg-blue-50 border-l-4 border-primary p-6 rounded">
                <p className="text-gray-700 font-roboto">
                  <strong>Last Updated:</strong> February 2026
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
