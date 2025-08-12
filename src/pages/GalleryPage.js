import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";

const galleryItems = [
  { type: 'image', src: 'Hackathon 2024 event', alt: 'Students collaborating at Hackathon 2024' },
  { type: 'image', src: 'Workshop on AI', alt: 'Speaker presenting at an AI workshop' },
  { type: 'video', src: 'Club introduction video', alt: 'A short video showcasing club activities' },
  { type: 'image', src: 'Team building event', alt: 'Club members at a team building event' },
  { type: 'image', src: 'Coding competition winners', alt: 'Winners of the annual coding competition' },
  { type: 'image', src: 'Guest speaker session', alt: 'Guest speaker from a tech company' },
];

const GalleryPage = () => {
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
        <title>Gallery - ICT Club</title>
        <meta name="description" content="Photo and video gallery of the ICT Club's events, workshops, and activities." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Event Gallery</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-300">
            A visual journey through our memorable moments.
          </p>
        </motion.div>

        <div className="flex justify-center mb-12">
          <div className="flex space-x-2 bg-slate-800 p-1 rounded-lg">
            <Button onClick={handleNotImplemented} className="bg-blue-500 hover:bg-blue-600">All</Button>
            <Button onClick={handleNotImplemented} variant="ghost" className="hover:bg-slate-700">Photos</Button>
            <Button onClick={handleNotImplemented} variant="ghost" className="hover:bg-slate-700">Videos</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="group relative aspect-w-1 aspect-h-1 bg-slate-800 rounded-lg overflow-hidden"
              onClick={handleNotImplemented}
            >
              <img  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt={item.alt} src="https://images.unsplash.com/photo-1663647235366-fbdae0050867" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/30 backdrop-blur-sm p-4 rounded-full">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;