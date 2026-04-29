import React from 'react';
import { motion } from 'framer-motion';

const Terms = () => {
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
              Terms & Conditions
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
              <h2 className="text-2xl md:text-3xl font-poppins font-bold text-dark mb-4">Terms & Conditions</h2>
              <p className="text-gray-700 font-roboto leading-relaxed">
                By engaging CodePeak Nepal for digital services, you agree to the following terms and conditions.
              </p>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-poppins font-bold text-dark mb-3">Payment Terms</h3>
              <div className="space-y-3 text-gray-700 font-roboto">
                <p>
                  <strong className="text-dark">50% Advance Payment:</strong> Required to start the project. We begin work only after receiving the advance payment.
                </p>
                <p>
                  <strong className="text-dark">50% Final Payment:</strong> Due before the final delivery of the project. The project goes live only after this payment is received.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-poppins font-bold text-dark mb-3">Timeline & Delivery</h3>
              <ul className="list-disc list-inside text-gray-700 font-roboto space-y-2">
                <li>Websites: 7-20 days depending on complexity</li>
                <li>E-commerce stores: 14-18 days</li>
                <li>Mobile apps: 10-25 days</li>
                <li>Timelines start after advance payment is received</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-poppins font-bold text-dark mb-3">Hosting & Domain</h3>
              <ul className="list-disc list-inside text-gray-700 font-roboto space-y-2">
                <li>1 year of hosting is included in all packages</li>
                <li>Domain registration is included for .com.np domains</li>
                <li>After 1 year, hosting and domain can be renewed yearly</li>
                <li>We provide renewal reminders and can assist with renewal</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-poppins font-bold text-dark mb-3">Support & Maintenance</h3>
              <ul className="list-disc list-inside text-gray-700 font-roboto space-y-2">
                <li>1 year of free support is included in all packages</li>
                <li>Includes bug fixes, minor updates, and technical support</li>
                <li>After 1 year, maintenance packages are available</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-poppins font-bold text-dark mb-3">Revisions & Changes</h3>
              <p className="text-gray-700 font-roboto leading-relaxed">
                We include reasonable revisions in our packages. Major changes or additional features beyond the agreed scope may incur additional charges.
              </p>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-poppins font-bold text-dark mb-3">Intellectual Property</h3>
              <p className="text-gray-700 font-roboto leading-relaxed">
                Upon full payment, all custom development work becomes your property. We retain rights to use work samples for portfolio purposes.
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

export default Terms;
