import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CheckCircle, UserPlus } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/firebase';
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/firebase";

const benefits = [
  'Access to exclusive club resources and equipment',
  'Free participation in all workshops and events',
  'Receive certificates of participation and achievement',
  'Networking opportunities with peers and professionals',
  'Mentorship from senior members and club patrons',
];

const faqs = [
  {
    q: "Who can join the IT Club?",
    a: "Membership is open to all students of Viva College School, regardless of their current skill level. All you need is a passion for technology!"
  },
  {
    q: "Is there a membership fee?",
    a: "There is a small annual fee to cover the costs of materials and equipment. Please contact the club patron for the current fee structure."
  },
  {
    q: "How often does the club meet?",
    a: "We have general meetings twice a month, and workshops or special events are held on weekends."
  },
  {
    q: "Do I need my own laptop?",
    a: "While having your own laptop is beneficial, it's not a requirement. The school's computer labs are available for club activities."
  },
];

const MembershipPage = () => {
  const { toast } = useToast();

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const fullName = e.target["name"].value;
    const email = e.target["school-email"].value;
    const password = e.target["password"].value;
    const classLevel = e.target["class-level"].value;
    const interests = e.target["interests"].value;


    try {
      await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "members", email), {
  fullName,
  email,
  classLevel,
  interests,
  registeredAt: new Date()
});

      toast({
        title: "Registration Successful 🎉",
        description: `Welcome ${fullName}! You can now log in with your email.`,
      });

      // Optional: You can store `fullName`, `classLevel`, and `interests` in Firestore

      // Clear form or redirect
      e.target.reset();
    } catch (error) {
      toast({
        title: "Registration Failed",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  return (
    <div className="py-24 bg-brand-light-gray">
      <Helmet>
        <title>Membership - Viva College School IT Club</title>
        <meta name="description" content="Join the Viva College School IT Club and become part of our vibrant tech community. Find out the benefits and how to register." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark">Become a Member</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
            Join a community of innovators and start your journey in technology with us today.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3 bg-white p-8 sm:p-12 rounded-3xl shadow-lg"
          >
            <div className="flex items-center mb-8">
              <UserPlus className="h-10 w-10 text-brand-blue mr-4" />
              <h2 className="text-4xl font-extrabold text-brand-dark">Online Registration</h2>
            </div>
            <form onSubmit={handleFormSubmit} className="space-y-8">
              <div>
                <label htmlFor="name" className="block mb-2 text-gray-600 font-semibold">Full Name</label>
                <Input id="name" required className="bg-gray-100 rounded-2xl p-4 text-lg border-2 border-gray-200 focus:border-brand-blue" />
              </div>

              <div>
                <label htmlFor="school-email" className="block mb-2 text-gray-600 font-semibold">School Email Address</label>
                <Input type="email" id="school-email" required className="bg-gray-100 rounded-2xl p-4 text-lg border-2 border-gray-200 focus:border-brand-blue" />
              </div>

              <div>
                <label htmlFor="password" className="block mb-2 text-gray-600 font-semibold">Create a Password</label>
                <Input type="password" id="password" required minLength={6} className="bg-gray-100 rounded-2xl p-4 text-lg border-2 border-gray-200 focus:border-brand-blue" />
              </div>

              <div>
                <label htmlFor="class-level" className="block mb-2 text-gray-600 font-semibold">Class/Form</label>
                <Input id="class-level" required className="bg-gray-100 rounded-2xl p-4 text-lg border-2 border-gray-200 focus:border-brand-blue" />
              </div>

              <div>
                <label htmlFor="interests" className="block mb-2 text-gray-600 font-semibold">Areas of Interest (e.g., Coding, Robotics)</label>
                <Textarea id="interests" className="bg-gray-100 rounded-2xl p-4 min-h-[120px] text-lg border-2 border-gray-200 focus:border-brand-blue" />
              </div>

              <div>
                <Button type="submit" size="lg" className="w-full bg-brand-blue text-white font-bold rounded-2xl shadow-lg hover:bg-brand-cyan hover:text-brand-dark transition-all duration-300 transform hover:scale-105 h-16 text-lg">
                  Submit Registration
                </Button>
              </div>
            </form>
          </motion.div>

          <div className="lg:col-span-2 space-y-12">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <h2 className="text-3xl font-bold text-brand-dark mb-6">Membership Benefits</h2>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-start"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-600">{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-brand-dark mb-6">Frequently Asked Questions</h2>
              <Accordion type="single" collapsible className="w-full bg-white rounded-3xl p-2 px-6 shadow-lg">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="font-semibold text-lg hover:no-underline">{faq.q}</AccordionTrigger>
                    <AccordionContent className="text-gray-600">{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MembershipPage;
