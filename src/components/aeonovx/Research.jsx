import React from 'react';
import { motion } from 'framer-motion';

const Research = () => {
  return (
    <section className="py-40 px-6 md:px-20 bg-background border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="mb-24">
          <h2 className="text-4xl md:text-6xl text-white font-light mb-8">Research & <br/> Neural Engine</h2>
          <div className="h-[1px] w-full bg-gradient-to-r from-white/40 to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
                { title: "Neural Networks", desc: "Custom architectures designed for specific reasoning tasks." },
                { title: "Context Compression", desc: "Techniques to reduce token load while maintaining semantic density." },
                { title: "Multi-Agent Systems", desc: "Orchestrating specialized models for complex problem solving." }
            ].map((item, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="group"
                >
                    <div className="h-40 border-l border-b border-white/10 mb-6 relative overflow-hidden">
                        {/* Minimal abstract line animation */}
                        <motion.div 
                            className="absolute bottom-0 left-0 w-full h-[1px] bg-white group-hover:bg-white/80"
                            initial={{ width: "0%" }}
                            whileInView={{ width: "100%" }}
                            transition={{ duration: 1.5, delay: 0.5 + (i * 0.2) }}
                        />
                         <motion.div 
                            className="absolute bottom-0 left-0 w-[1px] h-full bg-white group-hover:bg-white/80"
                            initial={{ height: "0%" }}
                            whileInView={{ height: "100%" }}
                            transition={{ duration: 1.5, delay: 0.5 + (i * 0.2) }}
                        />
                    </div>
                    <h3 className="text-xl text-white font-medium mb-3">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Research;
