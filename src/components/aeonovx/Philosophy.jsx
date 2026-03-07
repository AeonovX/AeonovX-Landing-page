import React from 'react';
import { motion } from 'framer-motion';

const Philosophy = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="py-32 px-6 md:px-20 bg-background border-b border-white/5">
      <div className="max-w-5xl mx-auto space-y-24">
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="grid md:grid-cols-2 gap-12"
        >
          <div className="border-l border-white/20 pl-6">
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Vision</h3>
            <p className="text-2xl md:text-3xl font-light text-white leading-relaxed">
              We do not build products. We build <span className="text-white font-normal">infrastructure</span> for the next era of machine intelligence.
            </p>
          </div>
          <div className="pt-2">
             <p className="text-muted-foreground text-lg leading-relaxed">
               Most AI development is focused on the immediate—chatbots, generators, tools. Aeonovx focuses on the infinite. We are designing the neural architectures that will support systems far more complex than today's models.
             </p>
          </div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="grid md:grid-cols-2 gap-12"
        >
           <div className="md:col-start-2 border-l border-white/20 pl-6">
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Philosophy</h3>
            <p className="text-2xl md:text-3xl font-light text-white leading-relaxed">
              Long-term thinking in a field defined by speed.
            </p>
          </div>
          <div className="md:row-start-2 md:col-start-2 pt-2">
             <p className="text-muted-foreground text-lg leading-relaxed">
               True intelligence is not just about processing power; it is about memory, continuity, and reasoning. Our systems are built to reason over years, not just sessions.
             </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Philosophy;
