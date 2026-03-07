import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ForwardVision = () => {
  const { scrollYProgress } = useScroll();
  // We want this to feel slow and cinematic at the end
  const opacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);

  return (
    <section className="h-screen flex items-center justify-center bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 to-black opacity-50"></div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="max-w-4xl text-center px-6 relative z-10"
      >
        <p className="text-sm md:text-base text-muted-foreground uppercase tracking-[0.3em] mb-12">
            The Long Term
        </p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-white leading-tight mb-12">
          We are building the systems that will<br />
          <span className="text-white/50">outlast the hype.</span>
        </h2>
        <p className="text-lg text-zinc-500 max-w-2xl mx-auto">
            Intelligence is the new infrastructure. We are the architects.
        </p>
      </motion.div>
    </section>
  );
};

export default ForwardVision;
