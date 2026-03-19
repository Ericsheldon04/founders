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
                    className="w-full h-full object-cover blur-md scale-105"
                />
                <div className="absolute inset-0 bg-black/50" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="w-full max-w-5xl text-center lg:text-left mx-auto"
                    >
                        <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-bold font-heading mb-8 text-white tracking-tighter leading-[1] drop-shadow-2xl">
                            Innovation Begins <br />
                            <span className="italic text-primary-light">Anywhere</span>
                        </h1>

                        <div className="space-y-6 max-w-2xl mb-12 mx-auto lg:ml-0">
                            <p className="text-2xl md:text-3xl text-white font-body font-bold tracking-tight leading-tight text-center lg:text-left">
                                Building a grassroots entrepreneurship ecosystem in Tier-3 regions
                            </p>
                            <p className="text-lg md:text-xl text-white/80 font-body font-light italic text-justify px-4 lg:px-0">
                                Empowering communities through awareness and action.
                            </p>
                        </div>

                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block bg-[#ff4f5e] hover:bg-[#ff3b4b] text-white px-10 py-4 rounded-full text-sm md:text-base font-bold tracking-[0.2em] uppercase transition-all shadow-[0_8px_30px_rgb(255,79,94,0.3)] hover:shadow-[0_8px_30px_rgb(255,79,94,0.5)]"
                        >
                            Join the Community
                        </motion.a>
                    </motion.div>
                </div>
            

            {/* Spinning Circular Text — Corner peek */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.6 }}
                className="hidden md:block absolute -bottom-50 -right-50 md:-bottom-44 md:-right-44 lg:-bottom-52 lg:-right-52 w-72 h-72 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] z-20"
            >
                <CircularText
                    text="FOUNDERS OF CHIDAMBARAM • FOUNDERS OF CHIDAMBARAM • "
                    radius={190}
                    textClassName="text-white/70 font-black text-xs md:text-sm lg:text-base uppercase tracking-[0.2em] drop-shadow-lg"
                    spinSpeed={20}
                    className="absolute inset-0"
                />
                {/* Inner dashed ring (Clockwise) */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                    className="absolute inset-10 md:inset-16 lg:inset-20 border-2 border-dashed border-white/15 rounded-full"
                />
            </motion.div>
        </section>
    );
};

export default About;
