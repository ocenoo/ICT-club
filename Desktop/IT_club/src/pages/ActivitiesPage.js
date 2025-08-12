import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Code, Mic, Trophy, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";

const activities = [
  {
    icon: Code,
    title: 'Workshops',
    description: 'Hands-on sessions on the latest technologies like React, Python, Docker, and more.',
  },
  {
    icon: Trophy,
    title: 'Hackathons & Competitions',
    description: 'Annual hackathons and coding challenges to test your skills and build amazing projects.',
  },
  {
    icon: Mic,
    title: 'Seminars & Guest Talks',
    description: 'Learn from industry experts and alumni about their experiences and career paths.',
  },
  {
    icon: Briefcase,
    title: 'Past Projects Showcase',
    description: 'Explore innovative projects built by our members during various events and initiatives.',
  },
];

const ActivitiesPage = () => {
  const { toast } = useToast();

  const handleNotImplemented = () => {
    toast({
      title: "Feature not available",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <div className="py-16 sm:py-24 bg-slate-900">
      <Helmet>
        <title>Activities & Programs - ICT Club</title>
        <meta name="description" content="Explore the various activities and programs offered by the IT Club, including workshops, hackathons, and seminars." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Activities & Programs</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-300">
            Engage, learn, and grow with our diverse range of tech-focused events.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-800/50 p-8 rounded-lg"
            >
              <div className="flex items-center text-blue-400 mb-4">
                <activity.icon className="h-8 w-8 mr-4" />
                <h2 className="text-2xl font-bold text-white">{activity.title}</h2>
              </div>
              <p className="text-slate-400">{activity.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Past Project Showcase</h2>
          <p className="text-slate-400 mb-8 max-w-2xl mx-auto">A glimpse into the creativity and talent within our club.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((p) => (
              <div key={p} className="bg-slate-800 rounded-lg overflow-hidden group">
                <div className="aspect-w-16 aspect-h-9 bg-slate-700">
                  <img  class="w-full h-full object-cover" alt={`Project ${p}`} src="https://images.unsplash.com/photo-1597440836382-e5f0bd6155f7" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white">Project Title {p}</h3>
                  <p className="text-slate-400 mt-2">Brief description of the project and technologies used.</p>
                  <Button onClick={handleNotImplemented} variant="link" className="p-0 mt-4 text-blue-400 group-hover:text-blue-300">
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ActivitiesPage;