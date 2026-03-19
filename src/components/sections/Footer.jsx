import { motion } from 'framer-motion';
import { Mail, Instagram, Linkedin, Twitter, MessageCircle, Heart, Globe, MapPin, Phone } from 'lucide-react';

import Logo from '../ui/Logo';

const Footer = () => {
    const socialLinks = [
        { icon: Instagram, href: "https://www.instagram.com/foundersofchidambaram?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==", label: "Instagram" },
        { icon: Linkedin, href: "https://www.linkedin.com/company/founders-of-chidambaram/", label: "LinkedIn" },
        // { icon: Twitter, href: "https://x.com/FOC_Chidambaram", label: "Twitter" },
        { icon: MessageCircle, href: "https://wa.me/+917339156419", label: "WhatsApp" }
    ];

    return (
        <footer id="footer" className="py-16 relative overflow-hidden bg-gradient-to-r from-red-50 via-slate-100 to-white border-t-2 border-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 items-center">

                {/* Left Side: Description */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4">
                    <h2 className="text-3xl lg:text-4xl font-black font-heading tracking-tight uppercase text-slate-900 leading-[1.1]">
                        Founders of <br className="hidden lg:block" /><span className="text-[#ff4f5e] italic">Chidambaram</span>
                    </h2>
                    <p className="text-base lg:text-lg text-slate-700 font-body font-medium italic max-w-sm">
                        Building a future where innovation and entrepreneurship have no geographical boundaries.
                    </p>
                </div>

                {/* Center Side: Quick Links */}
                <div className="flex flex-col md:w-max md:mx-auto">
                    <h3 className="text-sm font-black uppercase tracking-[0.4em] text-slate-800 mb-8 text-left">Quick Links</h3>
                    <div className="flex flex-col items-start space-y-4">
                        <a href="#home" className="text-[14px] font-bold text-slate-600 hover:text-[#ff4f5e] transition-colors uppercase tracking-wider">home</a>
                        <a href="#about" className="text-[14px] font-bold text-slate-600 hover:text-[#ff4f5e] transition-colors uppercase tracking-wider">about</a>
                        <a href="#gallery" className="text-[14px] font-bold text-slate-600 hover:text-[#ff4f5e] transition-colors uppercase tracking-wider">gallery</a>
                        <a href="#contact" className="text-[14px] font-bold text-slate-600 hover:text-[#ff4f5e] transition-colors uppercase tracking-wider">contact</a>
                    </div>
                </div>

                {/* Right Side: Big Logo */}
                <div className="flex justify-center md:justify-end">
                    <Logo className="w-32 h-32 lg:w-48 lg:h-48 drop-shadow-xl" showText={false} />
                </div>
            </div>

            {/* Bottom Bar: Socials & Copyright */}
            <div className="container mx-auto px-6 mt-16 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                <div className="flex items-center gap-8 order-2 md:order-1">
                    {socialLinks.map((link, idx) => (
                        <motion.a
                            key={idx}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -4, scale: 1.15 }}
                            className="text-slate-600 hover:text-[#ff4f5e] transition-all"
                            aria-label={link.label}
                        >
                            <link.icon className="w-6 h-6 drop-shadow-sm" />
                        </motion.a>
                    ))}
                </div>

                <div className="flex flex-col items-center md:items-end gap-2 order-1 md:order-2">
                    <p className="text-slate-800 font-body tracking-widest text-xs md:text-sm italic uppercase">
                        © {new Date().getFullYear()} Founders of <span className="font-bold">Chidambaram.</span>
                    </p>
                    <p className="text-[11px] md:text-xs text-slate-600 font-body uppercase tracking-[0.2em] flex items-center gap-1.5 font-bold">
                        Handcrafted with
                        <Heart className="w-4 h-4 text-[#ff4f5e] fill-current" />By 
                        <a
                            href="https://www.rpntechworld.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-black transition-colors"
                        >
                            RPN Tech World
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
