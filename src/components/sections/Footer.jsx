import { motion } from 'framer-motion';
import { Mail, Instagram, Linkedin, Twitter, MessageCircle, Heart, Globe, MapPin, Phone } from 'lucide-react';

import Logo from '../ui/Logo';

const Footer = () => {
    const socialLinks = [
        { icon: Instagram, href: "#", label: "Instagram" },
        { icon: Linkedin, href: "#", label: "LinkedIn" },
        { icon: Twitter, href: "#", label: "Twitter" },
        { icon: MessageCircle, href: "#", label: "WhatsApp" }
    ];

    return (
        <footer id="contact" className="py-24 relative overflow-hidden bg-accent border-t border-primary/10">
            <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row justify-between gap-20 items-start">
                <div className="space-y-12">
                     <div className="flex flex-col items-start gap-4">
                        <Logo className="w-24 h-24 mb-6" showText={false} />
                        <h2 className="text-2xl font-black font-heading tracking-tight uppercase text-slate-900 leading-none">
                            Founders of <span className="text-primary italic">Chidambaram</span>
                        </h2>
                        <p className="text-lg text-slate-500 font-body italic max-w-sm">
                            Building a future where innovation and entrepreneurship have no geographical boundaries.
                        </p>
                    </div>
                </div>

                <div className="space-y-12">
                    <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-900">Contact Info</h3>
                    <div className="space-y-8">
                         <div className="flex items-center gap-6 group">
                            <div className="w-12 h-12 rounded-2xl glass border-slate-200 flex items-center justify-center p-3 group-hover:bg-primary transition-all duration-300 group-hover:shadow-lg shadow-sm">
                                <Mail className="w-6 h-6 text-primary group-hover:text-white" />
                            </div>
                            <p className="text-lg text-slate-500 group-hover:text-slate-900 transition-colors">hello@focchidambaram.com</p>
                         </div>
                         <div className="flex items-center gap-6 group">
                            <div className="w-12 h-12 rounded-2xl glass border-slate-200 flex items-center justify-center p-3 group-hover:bg-secondary transition-all duration-300 group-hover:shadow-lg shadow-sm">
                                <MapPin className="w-6 h-6 text-secondary group-hover:text-white" />
                            </div>
                            <p className="text-lg text-slate-500 group-hover:text-slate-900 transition-colors">Chidambaram, Tamil Nadu, IN</p>
                         </div>
                         <div className="flex items-center gap-6 group">
                            <div className="w-12 h-12 rounded-2xl glass border-slate-200 flex items-center justify-center p-3 group-hover:bg-accent transition-all duration-300 group-hover:shadow-lg shadow-sm">
                                <Phone className="w-6 h-6 text-accent group-hover:text-white" />
                            </div>
                            <p className="text-lg text-slate-500 group-hover:text-slate-900 transition-colors">+91 98765 43210</p>
                         </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 mt-32 pt-16 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
                 <div className="flex items-center gap-12 order-2 md:order-1">
                    {socialLinks.map((link, idx) => (
                         <motion.a
                            key={idx}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -5, color: '#0066FF' }}
                            className="text-slate-400 transition-all font-bold"
                            aria-label={link.label}
                         >
                            <link.icon className="w-8 h-8" />
                         </motion.a>
                    ))}
                 </div>
                 
                 <div className="flex flex-col items-center md:items-end gap-2 order-1 md:order-2">
                    <p className="text-slate-400 font-body tracking-widest text-sm italic uppercase">
                        © 2026 Founders of <span className="text-slate-900 font-bold">Chidambaram.</span>
                    </p>
                    <p className="text-[10px] text-slate-300 font-body uppercase tracking-[0.3em] flex items-center gap-2">
                        Handcrafted with <Heart className="w-3 h-3 text-red-500/50" /> by Antigravity Studio
                    </p>
                 </div>
            </div>
        </footer>
    );
};

export default Footer;
