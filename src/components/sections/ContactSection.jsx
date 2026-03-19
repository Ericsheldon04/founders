import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

const ContactSection = () => {
    return (
        <section id="contact" className="py-32 md:py-40 relative bg-white overflow-hidden border-t border-slate-100">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#ff4f5e]/5 rounded-full blur-[80px] pointer-events-none -translate-x-1/3 -translate-y-1/3"></div>

            <div className="container mx-auto px-6 relative z-10 max-w-6xl">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-[#ff4f5e] font-bold uppercase tracking-[0.4em] text-[11px] mb-4"
                    >
                        Reach Out
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="text-4xl md:text-5xl font-black font-heading tracking-tight text-slate-900"
                    >
                        Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4f5e] to-[#ff3b4b] inline-block pb-2 -mb-2">Connect</span>
                    </motion.h2>
                    <p className="mt-6 text-slate-500 max-w-2xl mx-auto font-body text-lg">
                        Have questions or want to get involved? We'd love to hear from you. Reach out to our team using the details below.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Email */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-slate-50 border border-slate-100 p-8 rounded-[2rem] flex flex-col items-center text-center hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all duration-300 group"
                    >
                        <div className="w-16 h-16 rounded-[1.5rem] bg-white border border-slate-200 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#ff4f5e] group-hover:border-[#ff4f5e] transition-all duration-300 shadow-sm">
                            <Mail className="w-7 h-7 text-slate-700 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-lg font-black text-slate-900 mb-2 uppercase tracking-wide">Email Us</h3>
                        <a href="mailto:hello@foundersofchidambaram.com" className="text-slate-500 font-medium group-hover:text-[#ff4f5e] transition-all">hello@foundersofchidambaram.com</a>
                    </motion.div>
                    {/* Location */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="bg-slate-50 border border-slate-100 p-8 rounded-[2rem] flex flex-col items-center text-center hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all duration-300 group"
                    >
                        <div className="w-16 h-16 rounded-[1.5rem] bg-white border border-slate-200 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#ff4f5e] group-hover:border-[#ff4f5e] transition-all duration-300 shadow-sm">
                            <MapPin className="w-7 h-7 text-slate-700 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-lg font-black text-slate-900 mb-2 uppercase tracking-wide">Visit Us</h3>
                        <p className="text-slate-500 font-medium group-hover:text-[#ff4f5e] transition-all">Chidambaram, Tamil Nadu, IN</p>
                    </motion.div>

                    {/* Phone */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="bg-slate-50 border border-slate-100 p-8 rounded-[2rem] flex flex-col items-center text-center hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all duration-300 group"
                    >
                        <div className="w-16 h-16 rounded-[1.5rem] bg-white border border-slate-200 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#ff4f5e] group-hover:border-[#ff4f5e] transition-all duration-300 shadow-sm">
                            <Phone className="w-7 h-7 text-slate-700 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-lg font-black text-slate-900 mb-2 uppercase tracking-wide">Call Us</h3>
                        <a href="tel:+917339156419" className="text-slate-500 font-medium group-hover:text-[#ff4f5e] transition-all">+91 73391 56419</a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
