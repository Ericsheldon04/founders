import { motion } from 'framer-motion';
import { Target, Compass } from 'lucide-react';

const VisionMission = () => {
    return (
        <section id="vision-mission" className="py-24 lg:py-32 relative bg-slate-50 border-t border-slate-100 overflow-hidden">
            {/* Subtle background abstract shapes */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white rounded-full blur-[100px] opacity-60 pointer-events-none translate-x-1/2 -translate-y-1/2 z-0"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[80px] opacity-60 pointer-events-none -translate-x-1/2 translate-y-1/3 z-0"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10 relative">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 relative">

                    {/* Vertical Divider Line for desktop */}
                    <div className="hidden lg:block absolute left-1/2 top-4 bottom-4 w-[1px] bg-gradient-to-b from-transparent via-slate-200 to-transparent transform -translate-x-1/2"></div>

                    {/* Vision Text */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="flex flex-col items-center md:items-start text-center md:text-left lg:pr-12"
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <span className="flex items-center justify-center w-12 h-12 rounded-[1rem] bg-white shadow-sm border border-slate-100 text-[#ff4f5e]">
                                <Compass className="w-5 h-5" />
                            </span>
                            <h2 className="text-[11px] font-black tracking-[0.3em] uppercase text-slate-400">Our Vision</h2>
                        </div>
                        <h3 className="text-3xl md:text-5xl font-black font-heading tracking-tighter mb-8 text-slate-900 leading-[1.1]">
                            Transforming Chidambaram into a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4f5e] to-[#ff3b4b]">hotspot for innovation.</span>
                        </h3>
                        <div className="space-y-6">
                            <p className="text-lg md:text-xl text-slate-600 font-body leading-relaxed font-light text-justify">
                                We see a future where small towns are no longer underestimated, but celebrated as powerful starting points for global change. 
                            </p>
                            <p className="text-lg md:text-xl text-slate-600 font-body leading-relaxed font-light text-justify">
                                In this future, local students have access to cutting-edge learning, startups emerge from every street, businesses grow through collaboration, and technology becomes a bridge to endless possibilities. We believe that by empowering our people today, we can create an ecosystem that inspires generations, attracts opportunities from around the world, and proves that greatness knows no geographical boundaries.
                            </p>
                        </div>
                    </motion.div>

                    {/* Mission Text */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="flex flex-col items-center md:items-start text-center md:text-left lg:pl-12 lg:pt-24"
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <span className="flex items-center justify-center w-12 h-12 rounded-[1rem] bg-white shadow-sm border border-slate-100 text-[#ff4f5e]">
                                <Target className="w-5 h-5" />
                            </span>
                            <h2 className="text-[11px] font-black tracking-[0.3em] uppercase text-slate-400">Our Mission</h2>
                        </div>
                        <h3 className="text-3xl md:text-5xl font-black font-heading tracking-tighter mb-8 text-slate-900 leading-[1.1]">
                            Creating a thriving hub that <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4f5e] to-[#ff3b4b]">accelerates growth.</span>
                        </h3>
                        <div className="space-y-6">
                            <p className="text-lg md:text-xl text-slate-600 font-body leading-relaxed font-light text-justify">
                                Our mission is to create a thriving hub in our region that nurtures talent, fuels curiosity, and accelerates growth for students, entrepreneurs, innovators, and business owners. 
                            </p>
                            <p className="text-lg md:text-xl text-slate-600 font-body leading-relaxed font-light text-justify">
                                We aim to provide a platform where ideas are not just shared, but built upon; where people from diverse backgrounds can connect without barriers; and where resources, mentorship, and collaboration are available to everyone not just those in big cities. Through workshops, networking, skill-building programs, and real-world projects, we want to equip individuals with the knowledge, tools, and confidence to turn their visions into impactful realities that benefit both our local community and the world beyond.
                            </p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default VisionMission;
