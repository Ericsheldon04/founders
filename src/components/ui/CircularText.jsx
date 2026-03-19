import { motion } from 'framer-motion';

const CircularText = ({ 
  text = "FOUNDERS OF CHIDAMBARAM • FOUNDERS OF CHIDAMBARAM • ", 
  className = "",
  textClassName = "text-primary text-[0.7rem] font-bold uppercase tracking-[0.3em]",
  spinSpeed = 20,
  radius = 80 // Appropriate for the ~160px decorative circle size
}) => {
  const characters = text.split("");

  return (
    <div className={`relative flex items-center justify-center ${className} w-full h-full`}>
      <motion.div
        animate={{ rotate: [0, -360] }}
        transition={{ duration: spinSpeed, repeat: Infinity, ease: "linear" }}
        className="w-full h-full relative flex items-center justify-center"
      >
        {characters.map((char, i) => {
          const angle = (i / characters.length) * 360;
          return (
            <span
              key={i}
              className={`absolute origin-bottom select-none ${textClassName}`}
              style={{
                top: '50%',
                left: '50%',
                transform: `translate(-50%, -100%) rotate(${angle}deg) translateY(-${radius}px)`,
                opacity: char === '•' ? 0.3 : 1
              }}
            >
              {char}
            </span>
          );
        })}
      </motion.div>
    </div>
  );
};

export default CircularText;
