import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const { scrollY } = useScroll();
    const opacity = useTransform(scrollY, [0, 500], [1, 0]);

    return (
        <section id="about" className="relative min-h-screen flex items-center overflow-hidden py-32 bg-accent">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="text-left"
                    >
                        <h2 className="text-4xl md:text-6xl font-bold font-heading mb-10 text-slate-800 tracking-tight leading-tight">
                            About <span className="text-secondary italic">Us</span>
                        </h2>
                        
                        <div className="space-y-8 text-xl text-slate-600 font-body leading-relaxed font-light">
                            <p>
                                FOC is a <strong className="text-slate-800 font-bold">grassroots initiative</strong> founded on a powerful idea — meaningful change can begin anywhere, even in the smallest towns. 
                            </p>
                            <p>
                                We unite people, ideas, and action to address real-world challenges, raise awareness, and demonstrate that impactful innovation isn't limited to big cities. 
                            </p>
                            <p className="border-l-4 border-primary-light pl-8 italic">
                                Rooted in Chidambaram and driven by purpose, our mission is to collaborate, build, and create lasting change that reaches far beyond boundaries.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 50 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="relative hidden lg:flex justify-center items-center"
                    >
                        <div className="relative neumorphic p-4 rounded-[4rem] overflow-hidden group border-white/40 shadow-2xl w-full max-w-[600px]">
                            <div className="w-full h-[500px] sm:h-[650px] rounded-[3.5rem] bg-white flex items-center justify-center p-16 overflow-hidden group-hover:scale-[1.02] transition-transform duration-1000">
                                <img 
                                    src="/FOC Logo.png" 
                                    alt="Founders of Chidambaram"
                                    className="w-full h-full object-contain drop-shadow-lg"
                                />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent pointer-events-none rounded-[4rem]" />
                        </div>
                    </motion.div>
                </div>
            </div>
            
            {/* Soft Scroll Indicator */}
            <motion.div 
                style={{ opacity }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-10"
            >
                <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-slate-400 opacity-70">Scroll Down</span>
                <motion.div 
                    animate={{ y: [0, 25, 0] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    className="w-[1.5px] h-20 bg-gradient-to-b from-slate-300 to-transparent rounded-full shadow-sm"
                />
            </motion.div>
        </section>
    );
};

export default Hero;
