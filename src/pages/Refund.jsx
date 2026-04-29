import React from 'react';
import { motion } from 'framer-motion';

const Refund = () => {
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
              Refund Policy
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
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl md:text-3xl font-poppins font-bold text-dark mb-4">Refund Policy</h2>
              <p className="text-gray-700 font-roboto leading-relaxed">
                We are committed to customer satisfaction. Please review our refund policy below.
              </p>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded">
              <h3 className="text-xl font-poppins font-bold text-dark mb-3">💚 Refund Eligibility</h3>
              <p className="text-gray-700 font-roboto">
                <strong>Refunds are only applicable before development begins.</strong> Once work has commenced on your project, refunds cannot be issued.
              </p>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-poppins font-bold text-dark mb-3">Refund Request Process</h3>
              <ol className="list-decimal list-inside text-gray-700 font-roboto space-y-2">
                <li>Submit refund request within 48 hours of payment</li>
                <li>If no development work has begun, refund is approved</li>
                <li>Refund is processed within 5-7 business days</li>
                <li>A 5% processing fee may apply to some payment methods</li>
              </ol>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-poppins font-bold text-dark mb-3">When Refunds Cannot be Issued</h3>
              <ul className="list-disc list-inside text-gray-700 font-roboto space-y-2">
                <li>After development work has begun</li>
                <li>After the project design has been approved</li>
                <li>If more than 7 days have passed since payment</li>
                <li>If the project is already in testing phase</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-poppins font-bold text-dark mb-3">Our Commitment</h3>
              <p className="text-gray-700 font-roboto leading-relaxed">
                We stand behind our work and are committed to delivering quality results. If you're not satisfied with our services before development begins, we'll work with you to understand your concerns and process a refund if needed.
              </p>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-poppins font-bold text-dark mb-3">Disputes & Resolution</h3>
              <p className="text-gray-700 font-roboto leading-relaxed">
                If you have any disputes regarding refunds, please contact us immediately. We're happy to discuss and resolve any issues to ensure your satisfaction.
              </p>
            </div>

            <div>
              <h4 className="font-poppins font-bold text-dark mb-3">📞 Contact for Refunds</h4>
              <p className="text-gray-700 font-roboto">
                Email: info@codepeaknepal.com
                <br />
                Phone: +977 1 234 5678
                <br />
                WhatsApp: +977 98XXXXXXXX
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-primary p-6 rounded">
              <p className="text-gray-700 font-roboto">
                <strong>Last Updated:</strong> February 2026
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Refund;
