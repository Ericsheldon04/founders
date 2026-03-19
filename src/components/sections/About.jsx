import { motion } from 'framer-motion';
import { Target, Lightbulb, TrendingUp } from 'lucide-react';
import CircularText from '../ui/CircularText';

const About = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Full-width Background Image with Blur */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="/community/01.jpeg" 
                    alt="Founders of Chidambaram" 
                    className="w-full h-full object-cover blur-[4px] scale-105"
                />
                <div className="absolute inset-0 bg-black/50" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32 w-full">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="lg:w-3/4 text-left"
                    >
                        <h1 className="text-5xl md:text-7xl lg:text-[7.5rem] font-bold font-heading mb-10 text-white tracking-tighter leading-[0.9] drop-shadow-2xl">
                            Innovation Begins <br />
                            <span className="italic text-primary-light">Anywhere</span>
                        </h1>
                        
                        <div className="space-y-6 max-w-4xl">
                            <p className="text-2xl md:text-4xl text-white font-body font-bold tracking-tight leading-tight">
                                Building a grassroots entrepreneurship ecosystem in Tier-3 regions
                            </p>
                            <p className="text-xl md:text-2xl text-white/80 font-body font-light italic">
                                Empowering communities through awareness and action.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right 3D Button */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.3 }}
                        className="lg:w-1/4 flex justify-center lg:justify-end w-full"
                    >
                        <motion.a
                            href="#contact"
                            whileHover={{ 
                                scale: 1.1, 
                                rotateY: -10, 
                                rotateX: 10,
                                z: 50,
                                boxShadow: "20px 20px 60px rgba(0,0,0,0.6), -20px -20px 60px rgba(255,255,255,0.1)"
                            }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                            className="group relative inline-flex items-center justify-center px-12 py-12 rounded-full bg-accent text-slate-900 font-black text-xs tracking-[0.3em] uppercase transition-all shadow-[10px_10px_30px_rgba(0,0,0,0.4)] border border-white/20 active:shadow-inner"
                            style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
                        >
                            <span className="relative z-10 flex flex-col items-center gap-2">
                                CONTACT US
                                <div className="w-8 h-[2px] bg-primary group-hover:w-12 transition-all duration-300" />
                            </span>
                            {/* 3D Depth Layer */}
                            <div className="absolute inset-x-0 bottom-[-8px] h-8 bg-black/20 rounded-b-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.a>
                    </motion.div>
                </div>
            </div>

            {/* Spinning Circular Text — Corner peek */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.6 }}
                className="absolute -bottom-50 -right-50 md:-bottom-44 md:-right-44 lg:-bottom-52 lg:-right-52 w-72 h-72 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] z-20"
            >
                <CircularText 
                    text="FOUNDERS OF CHIDAMBARAM • FOUNDERS OF CHIDAMBARAM • " 
                    radius={190}
                    textClassName="text-white/70 font-black text-xs md:text-sm lg:text-base uppercase tracking-[0.2em] drop-shadow-lg"
                    spinSpeed={20000}
                    className="absolute inset-0"
                />
                {/* Inner dashed ring */}
                <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                    className="absolute inset-10 md:inset-16 lg:inset-20 border-2 border-dashed border-white/15 rounded-full"
                />
            </motion.div>
        </section>
    );
};

export default About;
