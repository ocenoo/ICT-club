import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CheckCircle, UserPlus } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const benefits = [
  'Access to exclusive workshops and resources',
  'Networking opportunities with peers and professionals',
  'Hands-on project experience',
  'Leadership and teamwork skill development',
  'A vibrant community of tech enthusiasts',
];

const MembershipPage = () => {
  const { toast } = useToast();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Registration Submitted!",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <div className="py-16 sm:py-24 bg-slate-900">
      <Helmet>
        <title>Membership - ICT Club</title>
        <meta name="description" content="Join the ICT Club and become part of our vibrant tech community. Find out about the benefits and how to register." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Become a Member</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-300">
            Join a community of innovators and start your journey in tech with us.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-white mb-6">Membership Benefits</h2>
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <h3 className="text-2xl font-bold text-white mb-4">Requirements</h3>
              <p className="text-slate-400">Membership is open to all students with a passion for technology, regardless of their major. The only requirement is a desire to learn and collaborate!</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-slate-800/50 p-8 rounded-lg"
          >
            <div className="flex items-center mb-6">
              <UserPlus className="h-8 w-8 text-blue-400 mr-4" />
              <h2 className="text-3xl font-bold text-white">Registration Form</h2>
            </div>
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300">Full Name</label>
                <input type="text" id="name" required className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300">Email Address</label>
                <input type="email" id="email" required className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label htmlFor="student-id" className="block text-sm font-medium text-slate-300">Student ID</label>
                <input type="text" id="student-id" required className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label htmlFor="major" className="block text-sm font-medium text-slate-300">Major/Field of Study</label>
                <input type="text" id="major" required className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3">
                  Register Now
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MembershipPage;