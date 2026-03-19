import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ZoomIn } from 'lucide-react';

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

    const [selectedImage, setSelectedImage] = useState(null);

    // Lock body scroll when modal is active
    useEffect(() => {
        if (selectedImage) {
            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        };
    }, [selectedImage]);

    // Duplicated array to create a seamless infinite loop
    const duplicatedImages = [...images, ...images];

    return (
        <section id="gallery" className="py-32 bg-white overflow-hidden relative border-t border-slate-100">
            <div className="container mx-auto px-6 mb-20 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-[#ff4f5e] font-bold uppercase tracking-[0.4em] text-[11px] mb-6"
                >
                    Community in Action
                </motion.div>
                <motion.h2 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-black font-heading tracking-tight text-slate-900"
                >
                    Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4f5e] to-[#ff3b4b] italic inline-block p-4 -m-4">Journey</span> Together
                </motion.h2>
            </div>

            {/* Infinite Marquee Train */}
            <div className="w-full relative flex items-center overflow-x-hidden group">
                <motion.div
                    className="flex gap-6 lg:gap-10 w-max items-center pr-6 lg:pr-10"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 70 }}
                >
                    {duplicatedImages.map((src, idx) => (
                        <div 
                            key={idx} 
                            onClick={() => setSelectedImage(src)}
                            className="relative w-[280px] h-[350px] md:w-[400px] md:h-[500px] bg-slate-100 overflow-hidden rounded-[2rem] cursor-pointer shrink-0 border border-slate-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] group/img hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.2)] transition-all duration-500"
                        >
                            <img 
                                src={src} 
                                alt={`FOC Gallery ${idx}`} 
                                className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-700" 
                            />
                            
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/20 transition-colors duration-500 flex items-center justify-center">
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileHover={{ opacity: 1, scale: 1 }}
                                    className="opacity-0 group-hover/img:opacity-100 p-4 rounded-full bg-white/30 backdrop-blur-md shadow-lg text-white transition-all duration-300 transform scale-50 group-hover/img:scale-100 border border-white/40"
                                >
                                    <ZoomIn className="w-6 h-6" />
                                </motion.div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Full Screen Image Modal using Portal */}
            {typeof document !== 'undefined' && createPortal(
                <AnimatePresence>
                    {selectedImage && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedImage(null)}
                            className="fixed inset-0 z-[9999] bg-slate-900/95 backdrop-blur-3xl flex flex-col items-center justify-center p-6 md:p-12 cursor-zoom-out"
                        >
                            {/* Close Button */}
                            <div className="absolute top-6 right-6 md:top-10 md:right-10 z-[10000]">
                                <button 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedImage(null);
                                    }}
                                    className="p-4 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all border border-white/20 hover:scale-110"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>
                            
                            {/* Enlarged Image */}
                            <motion.img
                                initial={{ scale: 0.9, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                                src={selectedImage}
                                alt="Full screen gallery zoom"
                                className="w-full h-full object-contain drop-shadow-2xl rounded-2xl cursor-default"
                                onClick={(e) => e.stopPropagation()} 
                            />
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}

        </section>
    );
};

export default ImageCarousel;
