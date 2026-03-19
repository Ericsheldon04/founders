import { motion } from 'framer-motion';
import { Target, Compass, Zap, Box } from 'lucide-react';

const VisionMission = () => {
    return (
        <section id="vision-mission" className="py-32 relative overflow-hidden bg-white">
            <div className="container mx-auto px-6 relative z-10 space-y-32">
                
                {/* Vision Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="flex flex-col md:flex-row items-start gap-12 md:gap-24"
                >
                    <div className="flex-shrink-0">
                        <div className="p-8 rounded-3xl bg-accent border border-primary/20 shadow-2xl shadow-primary/5">
                            <Compass className="w-16 h-16 text-slate-800" />
                        </div>
                    </div>
                    <div className="flex-grow">
                        <h2 className="text-4xl md:text-6xl font-black font-heading tracking-tight mb-8 text-slate-900 uppercase">
                            Vision
                        </h2>
                        <p className="text-xl md:text-2xl text-slate-500 font-body leading-relaxed font-light italic">
                            Our mission is to create a thriving hub in our region that nurtures talent, fuels curiosity, and accelerates growth for students, entrepreneurs, innovators, and business owners. We aim to provide a platform where ideas are not just shared, but built upon; where people from diverse backgrounds can connect without barriers; and where resources, mentorship, and collaboration are available to everyone not just those in big cities. Through workshops, networking, skill-building programs, and real-world projects, we want to equip individuals with the knowledge, tools, and confidence to turn their visions into impactful realities that benefit both our local community and the world beyond.
                        </p>
                    </div>
                </motion.div>

                {/* Mission Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="flex flex-col md:flex-row items-center gap-12 md:gap-24 text-right md:text-left"
                >
                    <div className="order-2 md:order-1 flex-grow">
                        <div className="flex justify-end pr-4">
                            <h2 className="text-4xl md:text-6xl font-black font-heading tracking-tight mb-8 text-slate-900 uppercase">
                                Mission
                            </h2>
                        </div>
                        <p className="text-xl md:text-2xl text-slate-500 font-body leading-relaxed font-light italic text-right">
                            Our vision is to transform Chidambaram into a recognized hotspot for innovation, entrepreneurship, and creative problem-solving. We see a future where small towns are no longer underestimated, but celebrated as powerful starting points for global change. In this future, local students have access to cuttingedge learning, startups emerge from every street, businesses grow through collaboration, and technology becomes a bridge to endless possibilities. We believe that by empowering our people today, we can create an ecosystem that inspires generations, attracts opportunities from around the world, and proves that greatness knows no geographical boundaries.
                        </p>
                    </div>
                    <div className="order-1 md:order-2 flex-shrink-0">
                        <div className="p-8 rounded-3xl bg-[#8FA08A]/10 border border-primary/20 shadow-2xl shadow-primary/5">
                            <Target className="w-16 h-16 text-slate-800" />
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default VisionMission;
