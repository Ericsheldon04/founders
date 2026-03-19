import { motion } from 'framer-motion';

const Logo = ({ className = "w-12 h-12", showText = true }) => {
  return (
    <div className={`relative flex items-center gap-4 ${className}`}>
      <motion.div 
        whileHover={{ rotate: 360 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className="relative w-full h-full origin-center"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <path
              id="circularPath"
              d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
            />
          </defs>
          
          {/* Rotating Circular Text */}
          <motion.text 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="text-[9px] font-black uppercase tracking-[0.1em] fill-slate-400 font-heading origin-center"
          >
            <textPath href="#circularPath" startOffset="0%">
              Founders of Chidambaram • Founders of Chidambaram • 
            </textPath>
          </motion.text>
          
          {/* Center Text */}
          <text 
            x="50" 
            y="54" 
            textAnchor="middle" 
            className="text-[18px] font-black font-heading fill-slate-900 tracking-tighter"
          >
            FOC
          </text>
        </svg>
      </motion.div>
      
      {showText && (
        <span className="text-2xl font-black font-heading tracking-tight uppercase whitespace-nowrap text-slate-800">
           Founders of <span className="text-primary-dark italic">Chidambaram</span>
        </span>
      )}
    </div>
  );
};

export default Logo;
