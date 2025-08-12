
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, Newspaper, Bot, Lightbulb, Users } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";
import Countdown from 'react-countdown';
import { TypeAnimation } from 'react-type-animation';
import image1 from '@/assets/image_1.png';
import techFair from '@/assets/tech-fair.jpg';
import roboticsKits from '@/assets/robotics-kits.jpg';



const highlightCards = [
    { icon: Lightbulb, title: "Coding Workshops", description: "Learn new skills with hands-on guidance." },
    { icon: Bot, title: "Robotics Club", description: "Build and program your own robots." },
    { icon: Users, title: "Community Outreach", description: "Share your knowledge and give back." }
];

const latestNews = [
    {
        title: "National ICT Win!",
        excerpt: "Our club brought home the first prize...",
        image: image1,
        alt: "A trophy with confetti"
    },
    {
        title: "Jinja Tech Fair Success",
        excerpt: "We showcased our projects to the community...",
        image: techFair,
        alt: "Students presenting at a tech fair"
    },
    {
        title: "New Robotics Kits Arrived",
        excerpt: "Get ready to build with brand new equipment...",
        image: roboticsKits,
        alt: "A set of new robotics kits on a table"
    }
];

const CountdownRenderer = ({ days, hours, minutes, seconds, completed }) => {
  if (completed) {
    return <span className="text-2xl md:text-3xl font-bold text-brand-blue">The event has started!</span>;
  } else {
    return (
      <div className="flex space-x-4">
        {[{value: days, label: 'Days'}, {value: hours, label: 'Hours'}, {value: minutes, label: 'Mins'}, {value: seconds, label: 'Secs'}].map(item => (
            <div key={item.label} className="text-center p-4 bg-white/50 rounded-2xl w-24">
                <div className="text-3xl md:text-5xl font-bold text-brand-blue">{String(item.value).padStart(2, '0')}</div>
                <div className="text-sm uppercase text-gray-600">{item.label}</div>
            </div>
        ))}
      </div>
    );
  }
};


const HomePage = () => {
  const { toast } = useToast();

  const handleNotImplemented = () => {
    toast({
      title: "Feature not available",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const upcomingEventDate = new Date('2025-09-01T09:00:00');

  return (
    <div className="overflow-x-hidden">
      <Helmet>
        <title>Home - Viva College School ICT Club</title>
        <meta name="description" content="Welcome to the official website of the Viva College School ICT Club, Jinja. Join us to learn, innovate, and collaborate on technology projects." />
      </Helmet>

      <section className="relative pt-24 pb-32 text-center bg-white">
        <div className="absolute inset-0 bg-[url('/img/grid.svg')] bg-repeat opacity-5"></div>
        <div className="container mx-auto px-4 relative">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold text-brand-dark tracking-tight"
          >
            Building Future Innovators at<br/>
            <span className="text-brand-blue">Viva College School ICT Club, Jinja.</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-600 h-14"
          >
            <TypeAnimation
              sequence={[
                'Fostering creativity, innovation, and collaboration.',
                2000,
                'Empowering students with practical IT skills.',
                2000,
                'Join us to code, build, and invent.',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4"
          >
            <Button asChild size="lg" className="bg-brand-blue text-white font-bold rounded-2xl shadow-lg hover:bg-brand-cyan hover:text-brand-dark transition-all duration-300 transform hover:scale-105 animate-pulse-glow">
              <Link to="/membership">
                Join Us <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-brand-blue border-brand-blue font-bold rounded-2xl shadow-lg hover:bg-brand-blue hover:text-white transition-all duration-300 transform hover:scale-105">
              <Link to="/activities">
                See Events <Calendar className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
      
      <section className="py-24 bg-brand-light-gray">
          <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                  {highlightCards.map((card, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                      >
                          <div className="inline-block p-4 bg-brand-cyan/10 rounded-2xl mb-4">
                            <card.icon className="h-10 w-10 text-brand-cyan" />
                          </div>
                          <h3 className="text-2xl font-bold mb-2 text-brand-dark">{card.title}</h3>
                          <p className="text-gray-600">{card.description}</p>
                      </motion.div>
                  ))}
              </div>
          </div>
      </section>

      <section className="py-24 bg-brand-cyan/10">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-4">Upcoming Event: Annual Tech Expo</h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">Join us for a day of innovation, projects, and fun! Countdown to the big day:</p>
            <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="flex justify-center"
            >
                <Countdown date={upcomingEventDate} renderer={CountdownRenderer} />
            </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark">Latest News & Updates</h2>
            <p className="text-gray-600 mt-2">Stay in the loop with our latest stories and achievements.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {latestNews.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-brand-light-gray rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="w-full h-48 bg-gray-200 overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt={item.alt} src={item.image} />
                </div>
                <div className="p-6">
                    <h3 className="text-xl font-bold text-brand-dark mb-2">{item.title}</h3>
                    <p className="text-gray-600 mb-4 flex-grow">{item.excerpt}</p>
                    <Button onClick={handleNotImplemented} variant="link" className="p-0 text-brand-blue font-bold hover:text-brand-cyan">
                      Read More <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
