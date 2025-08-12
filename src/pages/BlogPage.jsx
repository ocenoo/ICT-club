
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ArrowRight, Tag } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const blogPosts = [
  { title: 'Recap: National ICT Competition Win', category: 'Events', date: '2025-07-10', excerpt: 'How our team prepared and triumphed at the national level, bringing glory to Viva College School.', img: 'Students celebrating with a trophy'},
  { title: 'Student Success: School Timetable App', category: 'Success Stories', date: '2025-07-05', excerpt: 'Meet a club member who developed a mobile app to help students manage their schedules.', img: 'A student proudly showing an app on a smartphone'},
  { title: 'Tech Tip: Staying Safe Online', category: 'Tech Tips', date: '2025-06-28', excerpt: 'Our cybersecurity team shares essential tips for protecting your digital identity.', img: 'A digital lock icon on a computer screen'},
  { title: 'Intro to Python Workshop Highlights', category: 'Workshops', date: '2025-06-20', excerpt: 'See the highlights from our most recent, packed-out Python workshop for beginners.', img: 'Students collaborating in a coding workshop'},
  { title: 'Building Our First Community Website', category: 'Community', date: '2025-06-15', excerpt: 'Learn how we developed and launched a website for a local charity in Jinja.', img: 'A team of students working on a website design'},
  { title: 'What is an API? A Simple Explanation', category: 'Tutorials', date: '2025-06-10', excerpt: 'Breaking down a complex topic into easy-to-understand concepts for everyone.', img: 'A diagram explaining how an API works'},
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
    <div className="py-24 bg-brand-light-gray">
      <Helmet>
        <title>Blog - Viva College School IT Club</title>
        <meta name="description" content="Read the latest news, articles, and updates from the Viva College School IT Club." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark">Club Blog & News</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
            Stay updated with our latest activities, student successes, and tech tutorials.
          </p>
        </motion.div>

        <div className="mb-12 max-w-lg mx-auto relative">
          <Input
            type="search"
            placeholder="Search articles..."
            className="w-full p-4 pl-12 bg-white h-16 rounded-2xl text-lg border-2 border-gray-200 focus:border-brand-blue"
            onFocus={handleNotImplemented}
          />
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
            <Search className="h-6 w-6 text-gray-400" />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col overflow-hidden group"
            >
              <div className="w-full h-56 bg-gray-200 overflow-hidden">
                <img  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt={post.img} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="mb-3">
                  <span className="inline-flex items-center bg-brand-cyan/10 text-brand-cyan text-sm font-bold px-3 py-1 rounded-full">
                      <Tag className="w-4 h-4 mr-1.5" />
                      {post.category}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-brand-dark mb-2">{post.title}</h2>
                <p className="text-sm text-gray-500 mb-4">{post.date}</p>
                <p className="text-gray-600 flex-grow">{post.excerpt}</p>
                <Button onClick={handleNotImplemented} variant="link" className="p-0 mt-6 text-brand-blue font-bold hover:text-brand-cyan self-start">
                  Read Article <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
