import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from "@/components/ui/use-toast";
import { useNavigate, Link } from 'react-router-dom';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '@/firebase';


const MemberPortal = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({ title: "Login successful!", description: "Redirecting to dashboard..." });
      navigate("/dashboard");
    } catch (error) {
      toast({ title: "Login failed", description: error.message, variant: "destructive" });
    }
  };

  return (
    <div className="py-24 bg-brand-light-gray flex items-center justify-center min-h-[80vh]">
      <Helmet><title>Member Portal</title></Helmet>
      <motion.div className="w-full max-w-md p-10 bg-white rounded-3xl shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold">Member Login</h1>
          <p className="mt-2 text-gray-600">Access the ICT Club dashboard</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-8">
          <Input type="email" placeholder="Email" required value={email} onChange={e => setEmail(e.target.value)} />
          <Input type="password" placeholder="Password" required value={password} onChange={e => setPassword(e.target.value)} />
          <Button type="submit" size="lg" className="w-full">Login</Button>
          <p className="text-center text-sm text-gray-500">Don't have an account? <Link to="/register" className="font-bold text-brand-blue">Register</Link></p>
        </form>
      </motion.div>
    </div>
  );
};

export default MemberPortal;
