
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";
import { Camera, Video } from 'lucide-react';

const allItems = [
  { type: 'image', category: 'Hackathon', alt: 'Students collaborating at Hackathon 2024', src: "Students collaborating at a hackathon" },
  { type: 'video', category: 'Promo', alt: 'Club introduction video', src: "Promotional video for a school club" },
  { type: 'image', category: 'Competition', alt: 'Winners of the annual coding competition', src: "Students holding trophies at a competition" },
  { type: 'image', category: 'Workshop', alt: 'Speaker presenting at an AI workshop', src: "Teacher presenting at a workshop" },
  { type: 'image', category: 'Team Building', alt: 'Club members at a team building event', src: "Students having fun at a team building event" },
  { type: 'image', category: 'Workshop', alt: 'Guest speaker session from a tech company', src: "Guest speaker from a tech company" },
  { type: 'image', category: 'Hackathon', alt: 'Close-up of code on a screen during hackathon', src: "Code on a screen during a hackathon" },
  { type: 'image', category: 'Competition', alt: 'Students working on a robotics project', src: "Students working on a robotics project" },
];

const filters = ['All', 'Hackathon', 'Competition', 'Workshop', 'Promo', 'Team Building'];

const GalleryPage = () => {
  const { toast } = useToast();
  const [activeFilter, setActiveFilter] = useState('All');

  const handleNotImplemented = () => {
    toast({
      title: "Feature not available",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const filteredItems = activeFilter === 'All' 
    ? allItems 
    : allItems.filter(item => item.category === activeFilter);

  return (
    <div className="py-24 bg-brand-light-gray">
      <Helmet>
        <title>Gallery - Viva College School IT Club</title>
        <meta name="description" content="Photo and video gallery of the Viva College School IT Club's events, workshops, and activities." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark">Event Gallery</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
            A visual journey through our workshops, competitions, and memorable moments.
          </p>
        </motion.div>

        <div className="flex justify-center flex-wrap gap-3 mb-12">
            {filters.map(filter => (
                <Button key={filter} onClick={() => setActiveFilter(filter)} variant={activeFilter === filter ? 'default' : 'outline'}
                className={`rounded-full px-6 py-2 font-bold transition-all duration-300 ${activeFilter === filter ? 'bg-brand-blue text-white' : 'text-gray-600 bg-white border-gray-300'}`}>
                    {filter}
                </Button>
            ))}
        </div>
        
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {filteredItems.map((item, index) => (
                <motion.div
                    key={`${activeFilter}-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-lg break-inside-avoid"
                    onClick={handleNotImplemented}
                >
                    <img  className="w-full h-auto object-cover" alt={item.alt} src="https://images.unsplash.com/photo-1663647235366-fbdae0050867" />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                        <div className="transform scale-0 group-hover:scale-100 transition-transform duration-300">
                           {item.type === 'video' 
                           ? <Video className="h-12 w-12 text-white/80" /> 
                           : <Camera className="h-12 w-12 text-white/80" />}
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>

      </div>
    </div>
  );
};

export default GalleryPage;
