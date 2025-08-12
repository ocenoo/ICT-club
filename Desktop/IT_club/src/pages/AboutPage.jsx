
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Eye, Users, Code, Bot, ShieldCheck, HeartHandshake } from 'lucide-react';

const teamMembers = [
  { name: 'Mr. John Doe', position: 'Club Patron', img: 'A smiling male teacher with glasses in a classroom' },
  { name: 'Jane Akech', position: 'Student President', img: 'A confident African female student leader smiling' },
  { name: 'Peter Okello', position: 'Vice President', img: 'A young African male student looking at the camera' },
  { name: 'Aisha Nanteza', position: 'Events Coordinator', img: 'A smiling African female student organizing papers at a desk' },
];

const objectives = [
  { icon: Code, title: 'Coding Skills', description: 'Mastering languages from Python to JavaScript.' },
  { icon: Bot, title: 'Robotics & IoT', description: 'Building and programming smart devices.' },
  { icon: ShieldCheck, title: 'Cybersecurity', description: 'Learning to protect digital assets and data.' },
  { icon: HeartHandshake, title: 'Community Service', description: 'Applying tech skills to help Jinja community.' },
];

const timelineEvents = [
    { year: 2022, event: 'Club Founded', description: 'A small group of passionate students started the club.'},
    { year: 2023, event: 'First Community Bootcamp', description: 'Taught basic computer skills to 50 local residents.'},
    { year: 2024, event: 'National ICT Champions', description: 'Won first place in the National Schools Competition.'},
    { year: 'Today', event: 'Growing Strong', description: 'Over 100 active members and expanding programs.'},
];

const AboutPage = () => {
  return (
    <div className="py-24 bg-white">
      <Helmet>
        <title>About Us - Viva College School IT Club</title>
        <meta name="description" content="Learn about the Viva College School IT Club's mission, vision, history, and the team behind it." />
      </Helmet>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark">About The IT Club</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
            Discover our purpose, our journey, and the people driving our community forward.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }} className="bg-brand-light-gray p-8 rounded-3xl">
            <div className="flex items-center text-brand-blue mb-4">
              <Eye className="h-8 w-8 mr-3" />
              <h2 className="text-3xl font-bold">Our Vision</h2>
            </div>
            <p className="text-gray-600">To create a generation of digitally empowered students who can lead technological innovation within Viva College School and the Jinja community.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }} className="bg-brand-light-gray p-8 rounded-3xl">
            <div className="flex items-center text-brand-blue mb-4">
              <Target className="h-8 w-8 mr-3" />
              <h2 className="text-3xl font-bold">Our Mission</h2>
            </div>
            <p className="text-gray-600">Empowering students of Viva College School with practical IT skills, fostering creativity, innovation, and collaboration in technology.</p>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.3 }} className="mb-24">
            <h2 className="text-4xl font-extrabold text-brand-dark text-center mb-12">Our Core Objectives</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {objectives.map((obj, index) => (
                    <div key={index} className="text-center p-6 bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                        <div className="inline-block p-4 bg-brand-cyan/10 rounded-2xl mb-4">
                            <obj.icon className="h-10 w-10 text-brand-cyan" />
                        </div>
                        <h3 className="text-xl font-bold text-brand-dark">{obj.title}</h3>
                        <p className="text-gray-600 text-sm">{obj.description}</p>
                    </div>
                ))}
            </div>
        </motion.div>
        
        <div className="mb-24">
             <h2 className="text-4xl font-extrabold text-brand-dark text-center mb-12">Our Journey</h2>
             <div className="relative">
                 <div className="hidden md:block absolute top-0 left-1/2 w-0.5 h-full bg-gray-200"></div>
                 {timelineEvents.map((item, index) => (
                     <motion.div 
                        key={index} 
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2}}
                        className={`mb-8 flex justify-between items-center w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                     >
                         <div className="hidden md:block w-5/12"></div>
                         <div className="hidden md:block z-10">
                             <div className="w-6 h-6 bg-brand-blue rounded-full shadow-md"></div>
                         </div>
                         <div className="w-full md:w-5/12 bg-white p-6 rounded-3xl shadow-lg">
                             <p className="text-brand-blue font-bold text-lg">{item.year}</p>
                             <h3 className="text-xl font-bold text-brand-dark mt-1">{item.event}</h3>
                             <p className="text-gray-600 mt-2">{item.description}</p>
                         </div>
                     </motion.div>
                 ))}
             </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 50 }} whileInVw={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.6 }}>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-brand-dark">Meet the Leadership</h2>
            <p className="text-gray-600 mt-2 max-w-xl mx-auto">The dedicated leaders who make it all happen.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="text-center group"
                style={{ perspective: '1000px' }}
              >
                <div className="relative w-full pt-[100%] transition-transform duration-700" style={{ transformStyle: 'preserve-3d' }}>
                  <div className="absolute inset-0 bg-gray-200 rounded-3xl overflow-hidden shadow-lg group-hover:[transform:rotateY(180deg)] transition-transform duration-700" style={{ backfaceVisibility: 'hidden' }}>
                    <img  class="w-full h-full object-cover" alt={member.name} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                  </div>
                  <div className="absolute inset-0 bg-brand-blue rounded-3xl flex flex-col items-center justify-center p-4 [transform:rotateY(180deg)] group-hover:[transform:rotateY(0deg)] transition-transform duration-700" style={{ backfaceVisibility: 'hidden' }}>
                      <h3 className="text-xl font-bold text-white">{member.name}</h3>
                      <p className="text-brand-yellow font-semibold">{member.position}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;
