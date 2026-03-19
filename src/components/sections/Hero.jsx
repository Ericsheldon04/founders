import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const { scrollY } = useScroll();
    const opacity = useTransform(scrollY, [0, 500], [1, 0]);

    return (
        <section id="about" className="relative min-h-screen flex items-center overflow-hidden py-32 bg-white">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="text-left"
                    >
                        <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold font-heading mb-10 text-slate-900 tracking-tight leading-tight text-center md:text-left">
                            About <span className="text-[#ff4f5e] italic">Us</span>
                        </h2>

                        <div className="space-y-8 text-lg lg:text-xl text-slate-600 font-body leading-relaxed font-light">
                            <p className="text-justify">
                                FOC is a <strong className="text-slate-900 font-bold">grassroots initiative</strong> founded on a powerful idea — meaningful change can begin anywhere, even in the smallest towns.
                            </p>
                            <p className="text-justify">
                                We unite people, ideas, and action to address real-world challenges, raise awareness, and demonstrate that impactful innovation isn't limited to big cities.
                            </p>
                            <p className="border-l-4 border-[#ff4f5e] pl-8 italic text-slate-700 bg-slate-50 py-5 pr-6 rounded-r-2xl shadow-sm text-justify">
                                Rooted in Chidambaram and driven by purpose, our mission is to collaborate, build, and create lasting change that reaches far beyond boundaries.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="relative flex justify-center lg:justify-end items-center mt-12 lg:mt-0"
                    >
                        <div className="relative w-full max-w-[420px] group">
                            {/* Subtle background glow */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-slate-100 to-white rounded-full scale-[1.1] blur-[30px] opacity-70 mix-blend-multiply"></div>

                            <div className="relative bg-white aspect-square rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-slate-100/60 flex items-center justify-center p-14 group-hover:shadow-[0_30px_70px_-15px_rgba(0,0,0,0.08)] transition-all duration-700">
                                <img
                                    src="/FOC Logo.png"
                                    alt="Founders of Chidambaram"
                                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.06)] group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>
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
