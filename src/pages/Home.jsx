import { motion, useScroll, useSpring } from 'framer-motion';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import VisionMission from '../components/sections/VisionMission';
import ImageCarousel from '../components/sections/ImageCarousel';
import ContactSection from '../components/sections/ContactSection';

const Home = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-[#F4F6EF] transition-colors duration-1000 selection:bg-primary/10">
        {/* Shady Vignette Overlay */}
        <div className="fixed inset-0 pointer-events-none z-[15] bg-shady-vignette" />

        {/* Minimalist Ambient Atmosphere */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-[0]">
            <motion.div 
               animate={{ 
                 scale: [1, 1.2, 1],
                 x: [0, 100, 0],
                 y: [0, 50, 0]
               }}
               transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-[-5%] left-[-5%] w-[600px] h-[600px] bg-[#8FA08A]/10 rounded-full blur-[140px]" 
            />
            <motion.div 
               animate={{ 
                 scale: [1.1, 1, 1.1],
                 x: [0, -80, 0],
                 y: [0, 100, 0]
               }}
               transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-[30%] right-[-10%] w-[700px] h-[700px] bg-[#AFC2AC]/10 rounded-full blur-[160px]" 
            />
        </div>

        {/* Home Content */}
        <main className="relative z-10 w-full">
            <div className="space-y-0">
                <About />
                <Hero />
                <VisionMission />
                <ImageCarousel />
                <ContactSection />
            </div>
        </main>
    </div>
  );
};

export default Home;
