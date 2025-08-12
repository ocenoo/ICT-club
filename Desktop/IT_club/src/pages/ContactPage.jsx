
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, MapPin, Facebook, Instagram, Linkedin, Github } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const ContactPage = () => {
  const { toast } = useToast();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const handleSocialClick = (socialMedia) => {
    toast({
      title: `Visit our ${socialMedia}`,
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <div className="py-24 bg-white">
      <Helmet>
        <title>Contact Us - Viva College School IT Club</title>
        <meta name="description" content="Get in touch with the Viva College School IT Club. Find our contact details, social media links, and send us a message." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark">Get In Touch</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
            Have questions, ideas, or want to collaborate? We'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-brand-light-gray p-8 sm:p-12 rounded-3xl"
          >
            <h2 className="text-4xl font-extrabold text-brand-dark mb-8">Send us a Message</h2>
            <form onSubmit={handleFormSubmit} className="space-y-8">
              <div className="relative floating-input">
                <Input id="contact-name" required className="bg-white rounded-2xl p-4 h-16 text-lg border-2 border-gray-200 focus:border-brand-blue" placeholder=" " />
                <label htmlFor="contact-name">Name</label>
              </div>
              <div className="relative floating-input">
                <Input type="email" id="contact-email" required className="bg-white rounded-2xl p-4 h-16 text-lg border-2 border-gray-200 focus:border-brand-blue" placeholder=" "/>
                <label htmlFor="contact-email">Email</label>
              </div>
              <div className="relative floating-input">
                <Textarea id="message" required className="bg-white rounded-2xl p-4 min-h-[140px] text-lg border-2 border-gray-200 focus:border-brand-blue" placeholder=" "/>
                <label htmlFor="message">Message</label>
              </div>
              <Button type="submit" size="lg" className="w-full bg-brand-blue text-white font-bold rounded-2xl shadow-lg hover:bg-brand-cyan hover:text-brand-dark transition-all duration-300 transform hover:scale-105 h-16 text-lg">
                Send Message
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="space-y-12"
          >
            <div>
                <h3 className="text-3xl font-bold text-brand-dark mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <div className="p-3 bg-brand-cyan/10 rounded-2xl mr-4"><Mail className="h-6 w-6 text-brand-cyan" /></div>
                    <span className="text-gray-700 text-lg">itclub@vivacollege.sc.ug</span>
                  </div>
                  <div className="flex items-start">
                    <div className="p-3 bg-brand-cyan/10 rounded-2xl mr-4"><MapPin className="h-6 w-6 text-brand-cyan" /></div>
                    <span className="text-gray-700 text-lg">Viva College School, Plot 123 Main Street, Jinja, Uganda</span>
                  </div>
                </div>
            </div>
            
            <div className="w-full h-80 bg-gray-200 rounded-3xl overflow-hidden shadow-lg">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31917.65675306613!2d33.18663467910156!3d0.4357718999999948!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177e7b686483691b%3A0x67b45c2759384dec!2sJinja!5e0!3m2!1sen!2sug!4v1672656700000!5m2!1sen!2sug"
                    className="w-full h-full border-0"
                    allowFullScreen=""
                    loading="lazy"
                    title="Jinja Location on Google Maps"
                    referrerPolicy="no-referrer-when-downgrade">
                </iframe>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-brand-dark mb-6">Follow Us</h3>
              <div className="flex space-x-6">
                {[Facebook, Instagram, Linkedin, Github].map((Icon, i) => (
                  <button key={i} onClick={() => handleSocialClick(Icon.displayName)} className="text-gray-500 hover:text-brand-blue transform hover:scale-125 transition-all duration-200">
                    <Icon className="h-8 w-8" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
