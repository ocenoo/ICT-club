import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { BookOpen, AppWindow, HardDrive, Download, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';

const allResources = [
  {
    name: 'Intro to Python.pdf',
    type: 'pdf',
    category: 'Python',
    desc: 'Beginner-friendly guide',
    link: '/files/Intro_to_Python.pdf',
  },
  {
    name: 'Web Dev Basics',
    type: 'video',
    category: 'Web Development',
    desc: 'Tutorial on HTML, CSS & JS',
    link: 'https://www.youtube.com/watch?v=UB1O30fR-EE', // example YouTube
  },
  {
    name: 'Cybersecurity Essentials.pdf',
    type: 'pdf',
    category: 'Cybersecurity',
    desc: 'Fundamentals of online safety',
    link: '/files/Cybersecurity_Essentials.pdf',
  },
  {
    name: 'VS Code Setup Guide',
    type: 'tool',
    category: 'Tools',
    desc: 'Code editor for all your projects',
    link: 'https://code.visualstudio.com/',
  },
  {
    name: 'Robotics with Arduino',
    type: 'video',
    category: 'Robotics',
    desc: 'Build your first robot',
    link: 'https://www.youtube.com/watch?v=G2I9NqJqVNk', // example YouTube
  },
  {
    name: 'Git & GitHub.pdf',
    type: 'pdf',
    category: 'Tools',
    desc: 'Version control for developers',
    link: '/files/Git_and_GitHub.pdf',
  },
];

const categories = ['All', 'Python', 'Web Development', 'Cybersecurity', 'Robotics', 'Tools'];

const ResourcesPage = () => {
  const [filter, setFilter] = useState('All');
  const filteredResources = filter === 'All' ? allResources : allResources.filter(r => r.category === filter);

  const getIcon = (type) => {
    switch(type) {
      case 'pdf': return <BookOpen className="h-8 w-8 text-brand-blue" />;
      case 'video': return <Youtube className="h-8 w-8 text-red-600" />;
      case 'tool': return <AppWindow className="h-8 w-8 text-green-600" />;
      default: return <BookOpen className="h-8 w-8 text-brand-blue" />;
    }
  };

  const isDownloadable = (type, link) => type === 'pdf' && link.startsWith('/files/');

  return (
    <div className="py-24 bg-brand-light-gray">
      <Helmet>
        <title>Resources - Viva College School ICT Club</title>
        <meta name="description" content="A curated list of learning materials, tools, and resources for ICT Club members." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark">Club Resources</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
            Your gateway to essential tools, tutorials, and learning platforms curated by the club.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map(cat => (
            <Button 
              key={cat}
              onClick={() => setFilter(cat)}
              variant={filter === cat ? "default" : "outline"}
              className={`rounded-full px-6 py-2 font-bold transition-all duration-300 ${
                filter === cat ? 'bg-brand-blue text-white' : 'text-gray-600 bg-white border-gray-300'
              }`}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Resource Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredResources.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex items-start space-x-4"
            >
              <div className="flex-shrink-0">{getIcon(item.type)}</div>
              <div className="flex-grow">
                <p className="font-bold text-lg text-brand-dark">{item.name}</p>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
              <Button asChild size="icon" variant="ghost" className="rounded-full hover:bg-gray-100">
                {isDownloadable(item.type, item.link) ? (
                  <a href={item.link} download>
                    <Download className="h-5 w-5 text-gray-500" />
                  </a>
                ) : (
                  <a href={item.link} target="_blank" rel="noopener noreferrer">
                    <Download className="h-5 w-5 text-gray-500" />
                  </a>
                )}
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-24 text-center bg-brand-blue text-white p-12 rounded-3xl"
        >
          <HardDrive className="h-12 w-12 text-brand-yellow mx-auto mb-4" />
          <h2 className="text-3xl font-extrabold mb-4">Newsletter Archive</h2>
          <p className="opacity-90 mb-8 max-w-2xl mx-auto">Catch up on past news, announcements, and tech tips from our monthly newsletters.</p>
          <Button size="lg" variant="outline" className="bg-white text-brand-blue font-bold border-white rounded-2xl hover:bg-brand-yellow hover:border-brand-yellow">
            Browse Archive
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default ResourcesPage;
