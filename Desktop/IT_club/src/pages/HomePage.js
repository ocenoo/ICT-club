import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, Newspaper } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const HomePage = () => {
  const { toast } = useToast();

  const handleNotImplemented = () => {
    toast({
      title: "Feature not available",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <div className="overflow-x-hidden">
      <Helmet>
        <title>ICT Club - Home</title>
        <meta name="description" content="Welcome to the official website of the ICT Club. Join us to learn, innovate, and collaborate on technology projects." />
      </Helmet>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative py-20 md:py-32 bg-slate-900 text-white text-center"
      >
        <div className="absolute inset-0 bg-grid-slate-800/[0.2] [mask-image:linear-gradient(to_bottom,white_5%,transparent_90%)]"></div>
        <div className="container mx-auto px-4 relative">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500"
          >
            Welcome to the ICT Club
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-slate-300"
          >
            Your hub for exploring technology, developing skills, and connecting with fellow tech enthusiasts.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4"
          >
            <Button asChild size="lg" className="bg-blue-500 hover:bg-blue-600 text-white font-semibold">
              <Link to="/membership">
                Join Our Club Today! <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-white border-slate-600 hover:bg-slate-800 hover:text-white">
              <Link to="/activities">
                See Upcoming Events <Calendar className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </motion.section>

      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Recent News & Updates</h2>
            <p className="text-slate-400 mt-2">Stay in the loop with our latest activities and achievements.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: item * 0.1 }}
                className="bg-slate-800/50 rounded-lg p-6 flex flex-col"
              >
                <Newspaper className="h-8 w-8 text-blue-400 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Blog Post Title {item}</h3>
                <p className="text-slate-400 flex-grow">A brief summary of the blog post will go here. This is placeholder text.</p>
                <Button onClick={handleNotImplemented} variant="link" className="p-0 mt-4 text-blue-400 hover:text-blue-300 self-start">
                  Read More <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-800/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Upcoming Events</h2>
            <p className="text-slate-400 mt-2">Don't miss out on our workshops, talks, and competitions.</p>
          </div>
          <div className="space-y-8">
            {[
              { title: 'Intro to React Workshop', date: '2025-08-15', type: 'Workshop' },
              { title: 'Cybersecurity Guest Talk', date: '2025-09-05', type: 'Seminar' },
              { title: 'Annual Hackathon', date: '2025-10-10', type: 'Competition' },
            ].map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-900 rounded-lg p-6 flex flex-col md:flex-row items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-blue-500/20 text-blue-300 p-3 rounded-lg">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-white">{event.title}</p>
                    <p className="text-sm text-slate-400">{event.date} • {event.type}</p>
                  </div>
                </div>
                <Button onClick={handleNotImplemented} variant="outline" className="border-slate-600 hover:bg-slate-800">
                  View Details
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;