import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const ImageCarousel = () => {
    const images = [
        "/WhatsApp Image 2026-03-19 at 6.58.34 AM (1).jpeg",
        "/WhatsApp Image 2026-03-19 at 6.58.34 AM.jpeg",
        "/WhatsApp Image 2026-03-19 at 6.58.35 AM (1).jpeg",
        "/WhatsApp Image 2026-03-19 at 6.58.35 AM (2).jpeg",
        "/WhatsApp Image 2026-03-19 at 6.58.35 AM.jpeg",
        "/WhatsApp Image 2026-03-19 at 6.58.36 AM (1).jpeg",
        "/WhatsApp Image 2026-03-19 at 6.58.36 AM (2).jpeg",
        "/WhatsApp Image 2026-03-19 at 6.58.36 AM.jpeg",
        "/WhatsApp Image 2026-03-19 at 6.58.37 AM (1).jpeg",
        "/WhatsApp Image 2026-03-19 at 6.58.37 AM (2).jpeg",
        "/WhatsApp Image 2026-03-19 at 6.58.37 AM.jpeg",
        "/WhatsApp Image 2026-03-19 at 7.58.44 AM.jpeg",
        "/WhatsApp Image 2026-03-19 at 7.59.55 AM.jpeg",
        "/WhatsApp Image 2026-03-19 at 7.59.56 AM.jpeg",
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [images.length]);

    return (
        <section className="py-24 bg-accent overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-primary font-bold uppercase tracking-[0.4em] text-[11px] mb-4"
                    >
                        Community in Action
                    </motion.div>
                    <h2 className="text-4xl md:text-6xl font-black font-heading tracking-tight text-slate-800">
                        Our <span className="text-primary italic">Journey</span> Together
                    </h2>
                </div>

                <div className="relative h-[400px] md:h-[600px] w-full max-w-6xl mx-auto neumorphic p-4 rounded-[3rem] overflow-hidden border-white/40">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, scale: 1.05, x: 50 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.95, x: -50 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute inset-4 rounded-[2.5rem] overflow-hidden"
                        >
                            <img 
                                src={images[currentIndex]} 
                                alt={`Community Slide ${currentIndex + 1}`}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Dots */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
                        {images.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-3 h-3 rounded-full transition-all duration-500 border border-white/40 ${
                                    index === currentIndex ? 'bg-primary w-8' : 'bg-white/40'
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ImageCarousel;
