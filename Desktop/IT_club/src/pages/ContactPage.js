import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Github } from 'lucide-react';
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
    <div className="py-16 sm:py-24 bg-slate-900">
      <Helmet>
        <title>Contact Us - ICT Club</title>
        <meta name="description" content="Get in touch with the ICT Club. Find our contact details, social media links, and send us a message." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Get In Touch</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-300">
            Have questions or ideas? We'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-slate-800/50 p-8 rounded-lg"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Send us a Message</h2>
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-slate-300">Name</label>
                <input type="text" id="contact-name" required className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-slate-300">Email</label>
                <input type="email" id="contact-email" required className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300">Message</label>
                <textarea id="message" rows="4" required className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
              </div>
              <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3">
                Send Message
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-bold text-white">Contact Information</h2>
            <div className="space-y-4">
              <div className="flex items-center">
                <Mail className="h-6 w-6 text-blue-400 mr-4" />
                <span className="text-slate-300">contact@itclub.edu</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-6 w-6 text-blue-400 mr-4" />
                <span className="text-slate-300">(123) 456-7890</span>
              </div>
              <div className="flex items-start">
                <MapPin className="h-6 w-6 text-blue-400 mr-4 mt-1" />
                <span className="text-slate-300">123 University Ave, Tech Building, Room 101<br />City, State, 12345</span>
              </div>
            </div>
            <div className="pt-6">
              <h3 className="text-2xl font-bold text-white mb-4">Follow Us</h3>
              <div className="flex space-x-6">
                <button onClick={() => handleSocialClick('Facebook')} className="text-slate-400 hover:text-white"><Facebook className="h-7 w-7" /></button>
                <button onClick={() => handleSocialClick('Instagram')} className="text-slate-400 hover:text-white"><Instagram className="h-7 w-7" /></button>
                <button onClick={() => handleSocialClick('LinkedIn')} className="text-slate-400 hover:text-white"><Linkedin className="h-7 w-7" /></button>
                <button onClick={() => handleSocialClick('GitHub')} className="text-slate-400 hover:text-white"><Github className="h-7 w-7" /></button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;