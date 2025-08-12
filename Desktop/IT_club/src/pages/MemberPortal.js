import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";

const MemberPortal = () => {
  const { toast } = useToast();

  const handleLogin = (e) => {
    e.preventDefault();
    toast({
      title: "Login Attempted",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <div className="py-16 sm:py-24 bg-slate-900 flex items-center justify-center min-h-[calc(100vh-10rem)]">
      <Helmet>
        <title>Member Portal - IT Club</title>
        <meta name="description" content="Login to the ICT Club member portal for exclusive access to resources and forums." />
      </Helmet>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md mx-auto p-8 bg-slate-800/50 rounded-lg"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-white">Member Portal</h1>
          <p className="mt-2 text-slate-300">
            Access exclusive content and connect with the community.
          </p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-slate-300">Username or Email</label>
            <input type="text" id="username" required className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-300">Password</label>
            <input type="password" id="password" required className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3">
            Login
          </Button>
        </form>
      </motion.div>
    </div>
  );
};

export default MemberPortal;