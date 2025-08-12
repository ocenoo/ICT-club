import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Search, ArrowRight } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const blogPosts = [
  { title: 'Recap: Annual Hackathon 2024', category: 'Events', date: '2025-07-10', excerpt: 'A look back at the highlights, winning projects, and memorable moments from our biggest event of the year.' },
  { title: '5 Essential VS Code Extensions for Web Developers', category: 'Tutorials', date: '2025-07-05', excerpt: 'Boost your productivity with these must-have extensions for Visual Studio Code.' },
  { title: 'The Rise of AI in Software Development', category: 'Trends', date: '2025-06-28', excerpt: 'Exploring how artificial intelligence is changing the landscape of software engineering.' },
];

const BlogPage = () => {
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
        <title>Blog - ICT Club</title>
        <meta name="description" content="Read the latest news, articles, and updates from the IT Club." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Club Blog & News</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-300">
            Stay updated with our latest activities, tech trends, and tutorials.
          </p>
        </motion.div>

        <div className="mb-12 max-w-2xl mx-auto">
          <div className="relative">
            <input
              type="search"
              placeholder="Search articles..."
              className="w-full p-4 pl-12 bg-slate-800 border-slate-700 rounded-lg text-white focus:ring-blue-500 focus:border-blue-500"
              onFocus={handleNotImplemented}
            />
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-800/50 rounded-lg p-6 flex flex-col"
            >
              <div className="mb-4">
                <span className="inline-block bg-blue-500/20 text-blue-300 text-xs font-semibold px-2.5 py-1 rounded-full">{post.category}</span>
              </div>
              <h2 className="text-xl font-bold text-white mb-2">{post.title}</h2>
              <p className="text-sm text-slate-400 mb-4">{post.date}</p>
              <p className="text-slate-300 flex-grow">{post.excerpt}</p>
              <Button onClick={handleNotImplemented} variant="link" className="p-0 mt-6 text-blue-400 hover:text-blue-300 self-start">
                Read More <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;