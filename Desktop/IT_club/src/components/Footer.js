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

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <Link to="/" className="flex items-center space-x-2">
              <Code className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold text-white">ICT Club</span>
            </Link>
            <p className="text-slate-400 text-base">
              Fostering innovation and collaboration in technology.
            </p>
            <div className="flex space-x-6">
              <button onClick={() => handleSocialClick('Facebook')} className="text-slate-400 hover:text-white">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-6 w-6" />
              </button>
              <button onClick={() => handleSocialClick('Instagram')} className="text-slate-400 hover:text-white">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-6 w-6" />
              </button>
              <button onClick={() => handleSocialClick('LinkedIn')} className="text-slate-400 hover:text-white">
                <span className="sr-only">LinkedIn</span>
                <Linkedin className="h-6 w-6" />
              </button>
              <button onClick={() => handleSocialClick('GitHub')} className="text-slate-400 hover:text-white">
                <span className="sr-only">GitHub</span>
                <Github className="h-6 w-6" />
              </button>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <p className="text-sm font-semibold text-slate-300 tracking-wider uppercase">Navigation</p>
                <ul className="mt-4 space-y-4">
                  <li><Link to="/about" className="text-base text-slate-400 hover:text-white">About</Link></li>
                  <li><Link to="/activities" className="text-base text-slate-400 hover:text-white">Activities</Link></li>
                  <li><Link to="/blog" className="text-base text-slate-400 hover:text-white">Blog</Link></li>
                  <li><Link to="/contact" className="text-base text-slate-400 hover:text-white">Contact</Link></li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <p className="text-sm font-semibold text-slate-300 tracking-wider uppercase">Membership</p>
                <ul className="mt-4 space-y-4">
                  <li><Link to="/membership" className="text-base text-slate-400 hover:text-white">Join Us</Link></li>
                  <li><Link to="/resources" className="text-base text-slate-400 hover:text-white">Resources</Link></li>
                  <li><Link to="/gallery" className="text-base text-slate-400 hover:text-white">Gallery</Link></li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
              <div>
                <p className="text-sm font-semibold text-slate-300 tracking-wider uppercase">Legal</p>
                <ul className="mt-4 space-y-4">
                  <li><Link to="/privacy" className="text-base text-slate-400 hover:text-white">Privacy Policy</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-800 pt-8">
          <p className="text-base text-slate-400 xl:text-center">&copy; {new Date().getFullYear()} IT Club. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;