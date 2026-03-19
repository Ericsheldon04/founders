import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../ui/Logo';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);

            // Scrollspy logic
            const sections = ['home', 'about', 'gallery', 'contact'];
            let current = 'home';
            
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 120) {
                        current = section;
                    }
                }
            }
            setActiveSection(current);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home', id: 'home' },
        { name: 'About', href: '#about', id: 'about' },
        { name: 'Gallery', href: '#gallery', id: 'gallery' },
        { name: 'Contact', href: '#contact', id: 'contact' },
    ];

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        };
    }, [mobileMenuOpen]);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 bg-white ${isScrolled ? 'py-3 shadow-md' : 'py-5 shadow-sm'
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Left: Logo */}
                <Link to="/" className="flex items-center gap-3 group">
                    <Logo className="w-14 h-14 opacity-90" showText={false} />
                </Link>

                {/* Center: Nav Menu */}
                <div className="hidden md:flex items-center gap-8 lg:gap-12">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`text-[12px] font-bold transition-all tracking-[0.2em] uppercase ${
                                activeSection === link.id ? 'text-[#ff4f5e]' : 'text-slate-500 hover:text-slate-900'
                            }`}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Right: Contact Button & Mobile Menu Toggle */}
                <div className="flex items-center gap-4">
                    <a
                        href="#contact"
                        className="hidden md:inline-block bg-[#ff4f5e] hover:bg-[#ff3b4b] text-white px-8 py-3 rounded-full text-[12px] font-bold tracking-[0.2em] transition-all shadow-md hover:shadow-lg"
                    >
                        CONTACT US
                    </a>

                    {/* Mobile toggle */}
                    <button
                        className="md:hidden p-3 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors relative z-[210]"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X className="w-7 h-7 text-slate-800" /> : <Menu className="w-7 h-7" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay & Drawer */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        {/* Backdrop Overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileMenuOpen(false)}
                            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] md:hidden"
                        />

                        {/* Right drawer */}
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: "spring", damping: 30, stiffness: 300, mass: 0.8 }}
                            className="fixed top-0 right-0 w-[80%] max-w-[340px] h-full bg-white z-[201] md:hidden flex flex-col shadow-[-20px_0_60px_rgba(0,0,0,0.1)] p-8 pt-24"
                        >
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#ff4f5e] mb-10 pl-2">Menu</span>
                                {navLinks.map((link, idx) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 * idx }}
                                        className="group flex items-center gap-4 py-4 px-2 border-b border-slate-50"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <span className={`text-xl font-bold tracking-tight transition-all uppercase ${
                                            activeSection === link.id ? 'text-[#ff4f5e]' : 'text-slate-800'
                                        }`}>
                                            {link.name}
                                        </span>
                                    </motion.a>
                                ))}
                            </div>

                            <div className="mt-auto pl-2">
                                <div className="flex gap-6 mb-10">
                                    <Instagram className="w-5 h-5 text-slate-400 hover:text-[#ff4f5e]" />
                                    <Linkedin className="w-5 h-5 text-slate-400 hover:text-[#ff4f5e]" />
                                    <MessageCircle className="w-5 h-5 text-slate-400 hover:text-[#ff4f5e]" />
                                </div>
                                <p className="text-[9px] text-slate-400 font-black uppercase tracking-[0.3em] leading-relaxed">
                                    Founders of <br/> Chidambaram
                                </p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </nav>
  );
};

export default Navbar;
