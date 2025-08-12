import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { BookOpen, Code, HardDrive, Link as LinkIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";

const resources = [
  {
    category: 'Tutorials & Learning',
    icon: BookOpen,
    items: [
      { name: 'React Docs', desc: 'Official documentation for React.js' },
      { name: 'MDN Web Docs', desc: 'Comprehensive resource for web technologies' },
      { name: 'freeCodeCamp', desc: 'Learn to code for free' },
    ],
  },
  {
    category: 'Recommended Software',
    icon: HardDrive,
    items: [
      { name: 'VS Code', desc: 'A powerful, lightweight code editor' },
      { name: 'Figma', desc: 'Collaborative interface design tool' },
      { name: 'Git', desc: 'Version control system' },
    ],
  },
  {
    category: 'Coding Practice',
    icon: Code,
    items: [
      { name: 'LeetCode', desc: 'Practice coding problems' },
      { name: 'HackerRank', desc: 'Challenges for various domains' },
      { name: 'Codewars', desc: 'Improve your skills by training with others' },
    ],
  },
];

const ResourcesPage = () => {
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
        <title>Resources - ICT Club</title>
        <meta name="description" content="A curated list of learning materials, tools, and resources for ICT Club members." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Member Resources</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-300">
            Your gateway to essential tools, tutorials, and learning platforms.
          </p>
        </motion.div>

        <div className="space-y-12">
          {resources.map((section, index) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="flex items-center mb-6">
                <section.icon className="h-8 w-8 text-blue-400 mr-4" />
                <h2 className="text-3xl font-bold text-white">{section.category}</h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.items.map((item) => (
                  <div key={item.name} className="bg-slate-800/50 p-6 rounded-lg flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-white">{item.name}</p>
                      <p className="text-sm text-slate-400">{item.desc}</p>
                    </div>
                    <Button onClick={handleNotImplemented} size="icon" variant="ghost">
                      <LinkIcon className="h-5 w-5 text-slate-400" />
                    </Button>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Newsletter Archive</h2>
          <p className="text-slate-400 mb-8 max-w-2xl mx-auto">Catch up on past news and announcements.</p>
          <Button onClick={handleNotImplemented} size="lg" variant="outline" className="border-slate-600 hover:bg-slate-800">
            Browse Archive
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default ResourcesPage;