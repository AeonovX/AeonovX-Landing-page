import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-between px-6 md:px-12 border-b border-border bg-grid bg-[length:40px_40px]">

      {/* Top Meta Data */}
      <div className="pt-12 flex justify-between items-start text-xs uppercase tracking-widest font-mono text-muted-foreground w-full max-w-[1400px] mx-auto">
        <span className="border border-border px-3 py-1">SYS.REL.2026</span>
        <span className="hidden md:inline-block border border-border px-3 py-1">DIGITAL INNOVATION LAB</span>
        <span className="border border-border px-3 py-1">RIGA / EU</span>
      </div>

      <div className="flex-grow flex flex-col justify-center max-w-[1400px] mx-auto w-full py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="max-w-5xl"
        >
          <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-serif leading-[1.05] tracking-tight mb-12 text-foreground">
            Some things are built <br className="hidden lg:block" />
            before the world is ready.
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-border pt-12">
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              AeonovX is a technology studio building platforms for how people will live, connect, and think — not how they do today. Abstracting the future into code.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-start md:items-center">
              <a href="#products" className="btn-structural group inline-flex border border-foreground bg-background px-8 py-4 text-sm font-medium uppercase tracking-widest text-foreground">
                <span className="relative z-10 transition-colors duration-300">Examine Systems</span>
              </a>
              <a href="#contact" className="inline-flex border-b border-border pb-1 text-sm font-medium uppercase tracking-widest hover:border-foreground transition-colors text-muted-foreground hover:text-foreground">
                Initiate Contact
              </a>
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;
