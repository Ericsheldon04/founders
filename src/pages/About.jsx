import { motion } from 'framer-motion';

const AboutPage = () => {
    return (
        <div className="pt-32 pb-20 min-h-screen bg-accent flex flex-col items-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="container mx-auto px-6 text-center"
            >
                <h1 className="text-6xl font-black mb-8 text-slate-900">About FOC</h1>
                <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
                    Founders of Chidambaram is a collective dedicated to fostering innovation and entrepreneurship in small-town India.
                </p>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="p-8 rounded-3xl glass border-slate-200 bg-white/50 text-left">
                            <h3 className="text-2xl font-bold mb-4">Our Value {item}</h3>
                            <p className="text-slate-500">Empowering local talent with global tools and networks.</p>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default AboutPage;
