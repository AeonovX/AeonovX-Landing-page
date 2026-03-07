import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const indicatorOpacity = useTransform(scrollY, [0, 150], [1, 0]);
  const y = useTransform(scrollY, [0, 300], [0, 50]);

  return (
    <section className="relative h-screen flex flex-col justify-center px-6 md:px-20 overflow-hidden bg-black text-white">
      {/* Background Animated Orbital Canvas (Placeholder using radial gradients and slow pulse) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.3, 0.4, 0.3]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.08)_0%,_transparent_60%)]"
        />
        <motion.div
          animate={{
            rotate: 360
          }}
          transition={{
            duration: 100,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.03)_10%,_transparent_40%)]"
        />
      </div>

      <motion.div
        style={{ opacity, y }}
        className="max-w-5xl z-10 mx-auto text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="inline-block"
        >
          <span className="inline-flex items-center justify-center px-4 py-1.5 mb-8 text-xs font-medium tracking-widest uppercase border border-white/20 rounded-full text-white/70">
            Digital Innovation Lab
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-[5rem] font-serif leading-[1.1] tracking-tight mb-8"
        >
          Some things are built before the world<br className="hidden md:block" /> is ready.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="text-lg md:text-xl text-white/60 font-light max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          AeonovX is a technology studio building platforms for how people will live, connect, and think — not how they do today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a href="#products" className="btn-shimmer px-8 py-4 bg-white text-black font-medium hover:bg-white/90 transition-colors w-full sm:w-auto text-center group">
            <span className="relative z-10">Explore our work</span>
          </a>
          <a href="#contact" className="px-8 py-4 bg-transparent text-white border border-white/20 hover:bg-white/5 transition-colors w-full sm:w-auto text-center">
            Get in touch
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        style={{ opacity: indicatorOpacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <motion.div
          animate={{ height: ["0px", "40px", "0px"], top: ["0%", "0%", "100%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] bg-white/50 absolute -top-12 h-10"
        />
        <div className="w-[1px] h-12 bg-white/10 relative overflow-hidden mt-2">
          <motion.div
            animate={{ top: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-0 right-0 h-4 bg-white"
          />
        </div>
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">Scroll</span>
      </motion.div>
    </section>
  );
};

export default Hero;
