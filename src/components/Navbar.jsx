import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Code, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Activities', path: '/activities' },
  { name: 'Membership', path: '/membership' },
  { name: 'Resources', path: '/resources' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-brand-blue p-2 rounded-xl group-hover:scale-110 transition-transform">
              <Code className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-extrabold text-brand-blue leading-tight">Viva College School</span>
              <span className="text-sm text-brand-cyan font-semibold leading-tight">IT Club, Jinja</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors duration-300 relative group ${
                    isActive ? 'text-brand-blue' : 'text-gray-600 hover:text-brand-blue'
                  }`
                }
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-cyan transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
              </NavLink>
            ))}
          </div>

          {/* Desktop Member Portal Button */}
          <div className="hidden md:flex items-center">
            <Link to="/portal">
              <Button className="bg-brand-blue hover:bg-brand-cyan hover:text-brand-dark text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105">
                Member Portal
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-brand-dark hover:text-brand-blue">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white shadow-lg"
          >
            <div className="px-4 pt-2 pb-6 space-y-2 sm:px-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-3 rounded-xl text-base font-semibold ${
                      isActive ? 'bg-brand-blue text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-brand-blue'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="pt-4 px-3">
                <Link to="/portal" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-brand-blue hover:bg-brand-cyan hover:text-brand-dark text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105">
                    Member Portal
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
