
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  return (
    <div className="py-24 bg-brand-light-gray">
      <Helmet>
        <title>Privacy Policy - Viva College School IT Club</title>
        <meta name="description" content="Viva College School IT Club's data privacy policy." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark">Privacy Policy</h1>
          <p className="mt-4 text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-4xl mx-auto text-gray-700 space-y-8 bg-white p-8 sm:p-12 rounded-3xl shadow-lg"
        >
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-brand-dark">1. Introduction</h2>
            <p>Welcome to the Viva College School IT Club. We are committed to protecting the personal information of our student members and your right to privacy. This policy outlines our practices regarding data collection, use, and protection.</p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-brand-dark">2. Information We Collect</h2>
            <p>We collect personal information that you voluntarily provide when you register for membership. This includes your Full Name, School Email Address, and Class/Form. We collect this information to manage club membership and activities.</p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-brand-dark">3. How We Use Your Information</h2>
            <p>We use the information collected solely for internal club purposes, including: communicating club news and events, organizing workshops and competitions, and maintaining a record of membership. Your information will not be used for any commercial purposes.</p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-brand-dark">4. Will Your Information Be Shared?</h2>
            <p>We do not share your personal information with any third parties outside of Viva College School administration when required. Your data is for club use only.</p>
          </div>
           <div className="space-y-4">
            <h2 className="text-2xl font-bold text-brand-dark">5. Data Security</h2>
            <p>We use administrative and technical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that no security measures are perfect or impenetrable.</p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-brand-dark">6. Contact Us</h2>
            <p>If you have questions or comments about this policy, you may email us at itclub@vivacollege.sc.ug.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
