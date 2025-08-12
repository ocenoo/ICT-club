
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Code, Trophy, Users, Briefcase, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const programs = [
  {
    value: "bootcamps",
    icon: Code,
    title: 'Coding Bootcamps',
    description: 'Intensive training sessions in languages like Python, JavaScript, and Java to build real-world applications.',
    img: "Students in a classroom learning to code on laptops"
  },
  {
    value: "hackathons",
    icon: Trophy,
    title: 'Hackathons & Competitions',
    description: 'Regular competitions to challenge students and foster a spirit of innovation and problem-solving under pressure.',
    img: "A group of students collaborating intensely around a table with laptops"
  },
  {
    value: "robotics",
    icon: Bot,
    title: 'Robotics Training',
    description: 'Hands-on workshops where members design, build, and program robots for various challenges.',
    img: "A student soldering a circuit board for a robot"
  },
  {
    value: "outreach",
    icon: Users,
    title: 'Community Service',
    description: 'We extend our skills to the Jinja community, teaching basic ICT literacy to local schools and groups.',
    img: "IT club members teaching younger kids on a laptop"
  },
];

const projects = [
    {title: "Smart Water Management", img: "An IoT device with sensors attached to a mini water tank"},
    {title: "School Events App", img: "A smartphone screen displaying a colorful event schedule app"},
    {title: "Health Info Portal", img: "A laptop showing a clean and modern health information website"},
    {title: "Automated Robot Arm", img: "A small robotic arm sorting colored blocks"},
    {title: "Local Business Website", img: "A beautiful e-commerce website for a local artisan on a tablet"},
    {title: "Recycling Bot", img: "A small robot designed to identify and sort recyclable materials"},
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
    <div className="py-24 bg-brand-light-gray">
      <Helmet>
        <title>Activities & Programs - Viva College School IT Club</title>
        <meta name="description" content="Explore coding bootcamps, competitions, and community outreach offered by the Viva College School IT Club." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark">Activities & Programs</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
            Engage, learn, and grow with our diverse range of tech-focused events.
          </p>
        </motion.div>

        <Tabs defaultValue="bootcamps" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 gap-4 bg-transparent p-0 h-auto mb-12">
            {programs.map((program) => (
              <TabsTrigger key={program.value} value={program.value} className="text-base font-semibold text-gray-600 bg-white rounded-2xl p-4 shadow-md data-[state=active]:bg-brand-blue data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300">
                <program.icon className="h-6 w-6 mr-2" /> {program.title}
              </TabsTrigger>
            ))}
          </TabsList>
          {programs.map((program) => (
            <TabsContent key={program.value} value={program.value}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white p-8 rounded-3xl shadow-xl grid md:grid-cols-2 gap-8 items-center"
              >
                <div className="order-2 md:order-1">
                  <h2 className="text-3xl font-bold text-brand-dark mb-4">{program.title}</h2>
                  <p className="text-gray-600 text-lg">{program.description}</p>
                </div>
                <div className="order-1 md:order-2 w-full h-64 md:h-80 rounded-3xl overflow-hidden">
                    <img  className="w-full h-full object-cover" alt={program.title} src="https://images.unsplash.com/photo-1591206246224-04b4624adef4" />
                </div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-24 text-center"
        >
          <h2 className="text-4xl font-extrabold text-brand-dark mb-4">Member Project Showcase</h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto text-lg">A glimpse into the creativity and talent flourishing within our club.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((p, index) => (
              <motion.div 
                key={index} 
                className="bg-white rounded-3xl overflow-hidden shadow-lg group cursor-pointer"
                onClick={handleNotImplemented}
                whileHover={{ y: -8, scale: 1.05, shadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)'}}
                transition={{ duration: 0.3 }}
              >
                <div className="aspect-w-16 aspect-h-9 bg-gray-200 overflow-hidden">
                  <img  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" alt={p.title} src="https://images.unsplash.com/photo-1458831623559-a65f28363ac9" />
                </div>
                <div className="p-6 text-left">
                  <h3 className="text-xl font-bold text-brand-dark">{p.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ActivitiesPage;
