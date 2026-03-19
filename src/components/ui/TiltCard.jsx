import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';

const TiltCard = ({ children, className }) => {
  return (
    <Tilt
      tiltMaxAngleX={15}
      tiltMaxAngleY={15}
      perspective={1000}
      scale={1.02}
      transitionSpeed={450}
      gyroscope={true}
      className={`${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </Tilt>
  );
};

export default TiltCard;
