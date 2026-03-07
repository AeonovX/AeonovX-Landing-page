import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const OversizedWord = ({ word }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0]);

  return (
    <div ref={containerRef} className="h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden w-full bg-background border-y border-white/5 relative">
      <motion.h2 
        style={{ x, opacity }}
        className="text-[12vw] md:text-[15vw] font-bold tracking-tighter text-white/10 whitespace-nowrap select-none"
      >
        {word}
      </motion.h2>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h2 className="text-xl md:text-3xl tracking-[1em] uppercase text-white font-light opacity-80 z-10">
           {word}
        </h2>
      </div>
    </div>
  );
};

export default OversizedWord;
