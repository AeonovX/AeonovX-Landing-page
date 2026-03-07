import React from 'react';
import { motion } from 'framer-motion';

const Manifesto = () => {
  return (
    <section className="py-32 px-6 md:px-20 bg-zinc-900/30 border-y border-white/5 relative overflow-hidden">
        {/* Decorative giant text background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.03]">
             <h2 className="text-[20vw] font-bold leading-none text-white">FUTURE</h2>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <div className="inline-block mb-8 px-3 py-1 border border-white/10 rounded-full">
                    <span className="text-xs uppercase tracking-[0.2em] text-white">The Manifesto</span>
                </div>
                
                <h3 className="text-3xl md:text-5xl font-light leading-tight text-white mb-10">
                    "We do not build tools for the present.<br /> 
                    We build <span className="text-zinc-500 line-through decoration-1">products</span> <span className="text-white border-b border-white pb-1">minds</span> for the future."
                </h3>

                <div className="grid md:grid-cols-2 gap-12 text-left">
                    <p className="text-muted-foreground leading-relaxed">
                        The era of static software is ending. The future belongs to systems that learn, adapt, and reason. At Aeonovx, we are not interested in the next feature update. We are interested in the next evolutionary leap.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                        Our research labs are blurring the lines between memory and processing, creating architectures that don't just compute—they understand. This is the foundation of the next century.
                    </p>
                </div>
            </motion.div>
        </div>
    </section>
  );
};

export default Manifesto;
