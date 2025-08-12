
import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Facebook, Instagram, Linkedin, Github } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const Footer = () => {
  const { toast } = useToast();

  const handleSocialClick = (socialMedia) => {
    toast({
      title: `Visit our ${socialMedia}`,
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, handler: () => handleSocialClick('Facebook') },
    { name: 'Instagram', icon: Instagram, handler: () => handleSocialClick('Instagram') },
    { name: 'LinkedIn', icon: Linkedin, handler: () => handleSocialClick('LinkedIn') },
    { name: 'GitHub', icon: Github, handler: () => handleSocialClick('GitHub') },
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-6 xl:col-span-1">
            <Link to="/" className="flex items-center space-x-3 group">
               <div className="bg-brand-blue p-2 rounded-xl group-hover:rotate-12 transition-transform">
                <Code className="h-6 w-6 text-white" />
              </div>
               <div>
                  <span className="text-lg font-extrabold text-brand-blue leading-tight">Viva College School IT Club</span>
                  <span className="text-sm text-brand-cyan font-semibold block">Jinja</span>
               </div>
            </Link>
            <p className="text-gray-600 text-base">
              Building Future Innovators.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map(social => (
                <button key={social.name} onClick={social.handler} className="text-gray-500 hover:text-brand-blue transform hover:scale-125 transition-all duration-200">
                  <span className="sr-only">{social.name}</span>
                  <social.icon className="h-6 w-6" />
                </button>
              ))}
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <p className="text-sm font-bold text-gray-800 tracking-wider uppercase">Quick Links</p>
                <ul className="mt-4 space-y-3">
                  <li><Link to="/about" className="text-base text-gray-600 hover:text-brand-blue">About</Link></li>
                  <li><Link to="/activities" className="text-base text-gray-600 hover:text-brand-blue">Activities</Link></li>
                  <li><Link to="/blog" className="text-base text-gray-600 hover:text-brand-blue">Blog</Link></li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <p className="text-sm font-bold text-gray-800 tracking-wider uppercase">Get Involved</p>
                <ul className="mt-4 space-y-3">
                  <li><Link to="/membership" className="text-base text-gray-600 hover:text-brand-blue">Join Us</Link></li>
                  <li><Link to="/resources" className="text-base text-gray-600 hover:text-brand-blue">Resources</Link></li>
                  <li><Link to="/contact" className="text-base text-gray-600 hover:text-brand-blue">Contact</Link></li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
              <div>
                <p className="text-sm font-bold text-gray-800 tracking-wider uppercase">Legal</p>
                <ul className="mt-4 space-y-3">
                  <li><Link to="/privacy" className="text-base text-gray-600 hover:text-brand-blue">Privacy Policy</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-200 pt-8">
          <p className="text-base text-gray-500 xl:text-center">&copy; {new Date().getFullYear()} Viva College School IT Club, Jinja. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
