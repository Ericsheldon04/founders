import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Target, Sparkles, LayoutGrid, Heart, Mail } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../ui/Logo';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${isScrolled ? 'py-4' : 'py-8'
        }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-4 group">
          <Logo className="w-14 h-14 opacity-80" showText={false} />
          <div className="flex flex-col">
            <span className="text-lg font-bold font-heading tracking-tight leading-none text-slate-800">Founders of</span>
            <span className="text-xl font-bold font-heading tracking-tight leading-none text-slate-700 italic">Chidambaram</span>
          </div>
        </Link>

        <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="hidden md:flex items-center gap-10 px-12 py-4 neumorphic border-white/40 shadow-sm backdrop-blur-md bg-white/30"
        >
            {navLinks.map((link) => (
                <Link
                    key={link.name}
                    to={link.href}
                    className="text-[11px] font-bold text-slate-500 hover:text-slate-800 transition-all tracking-[0.3em] uppercase"
                >
                    {link.name}
                </Link>
            ))}
        </motion.div>

        <div className="md:hidden flex items-center gap-6">
          {/* Mobile toggle */}
          <button
            className="p-3 rounded-xl neumorphic-sm border-white/40 text-slate-500"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-surface-50/95 backdrop-blur-2xl z-[200] md:hidden flex flex-col items-center justify-center gap-10"
          >
            <div className="absolute top-0 right-0 p-10">
               <button onClick={() => setMobileMenuOpen(false)} className="p-4 rounded-full neumorphic border-white/60">
                  <X className="w-8 h-8 text-slate-500" />
               </button>
            </div>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-4xl font-bold font-heading tracking-tight uppercase text-slate-800 hover:text-primary transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button
              className="mt-10 px-14 py-5 bg-primary border border-secondary/20 text-slate-800 rounded-2xl font-bold text-lg uppercase tracking-widest shadow-xl shadow-primary/20"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Started
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
