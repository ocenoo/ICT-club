import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Eye, History, Users } from 'lucide-react';

const teamMembers = [
  { name: 'Alex Johnson', position: 'President', img: 'A smiling person with short brown hair' },
  { name: 'Maria Garcia', position: 'Vice President', img: 'A person with long dark hair and glasses' },
  { name: 'Sam Lee', position: 'Treasurer', img: 'A person with black hair smiling at the camera' },
  { name: 'Jordan Smith', position: 'Secretary', img: 'A person with curly blonde hair' },
];

const AboutPage = () => {
  return (
    <div className="py-16 sm:py-24 bg-slate-900">
      <Helmet>
        <title>About Us - ICT Club</title>
        <meta name="description" content="Learn about the IT Club's mission, vision, history, and the team behind it." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">About The IT Club</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-300">
            Discover our purpose, our journey, and the people driving our community forward.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
            <div className="flex items-center text-blue-400 mb-4">
              <Eye className="h-8 w-8 mr-3" />
              <h2 className="text-2xl font-bold text-white">Our Vision</h2>
            </div>
            <p className="text-slate-400">To be a leading student organization that inspires and empowers the next generation of technology leaders and innovators.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
            <div className="flex items-center text-blue-400 mb-4">
              <Target className="h-8 w-8 mr-3" />
              <h2 className="text-2xl font-bold text-white">Our Mission</h2>
            </div>
            <p className="text-slate-400">Our mission is to provide a dynamic platform for students to learn, collaborate, and create with technology. We aim to bridge the gap between academic learning and real-world application.</p>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }} className="mb-20">
          <div className="flex items-center text-blue-400 mb-4">
            <History className="h-8 w-8 mr-3" />
            <h2 className="text-2xl font-bold text-white">Our History</h2>
          </div>
          <p className="text-slate-400">Founded in 2015 by a small group of passionate tech students, the IT Club has grown into a vibrant community of hundreds of members. From humble beginnings of hosting small study groups, we now organize major events like hackathons, workshops with industry experts, and large-scale collaborative projects.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.6 }}>
          <div className="text-center mb-12">
            <div className="flex items-center justify-center text-blue-400 mb-4">
              <Users className="h-8 w-8 mr-3" />
              <h2 className="text-3xl font-bold text-white">Meet the Team</h2>
            </div>
            <p className="text-slate-400">The dedicated leaders who make it all happen.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center bg-slate-800/50 p-6 rounded-lg"
              >
                <div className="w-32 h-32 rounded-full mx-auto mb-4 bg-slate-700 overflow-hidden">
                  <img  class="w-full h-full object-cover" alt={member.name} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                </div>
                <h3 className="text-xl font-semibold text-white">{member.name}</h3>
                <p className="text-blue-400">{member.position}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;