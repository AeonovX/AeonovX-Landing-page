import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const platforms = [
  {
    id: "gozeroing",
    name: "Gozeroing",
    tag: "Conversational Intelligence",
    desc: "Real-time web intelligence with deep memory architecture. Low-latency, high-precision reasoning for the modern web.",
    status: "Live"
  },
  {
    id: "itethr",
    name: "iTethr",
    tag: "Human-Centric AI",
    desc: "Community-driven intelligence loops designed for connection, continuity, and emotional awareness.",
    status: "Beta"
  },
  {
    id: "xseven",
    name: "XSeven AI",
    tag: "Applied Research",
    desc: "Experimental agent systems focused on automation logic and task-oriented intelligence.",
    status: "In Development"
  }
];

const Platforms = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-background">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden border-t border-white/5">
        
        <div className="absolute top-10 left-6 md:left-20 z-10">
          <h2 className="text-sm uppercase tracking-widest text-muted-foreground">The Ecosystem</h2>
        </div>

        <motion.div style={{ x }} className="flex gap-0 pl-6 md:pl-20">
          {platforms.map((platform) => (
            <div key={platform.id} className="w-[85vw] md:w-[60vw] flex-shrink-0 pr-12 md:pr-24">
              <div className="border border-white/10 bg-card p-12 h-[60vh] flex flex-col justify-between hover:border-white/30 transition-colors duration-500">
                <div className="flex justify-between items-start">
                    <span className="text-xs font-mono text-muted-foreground border border-white/10 px-2 py-1 uppercase">{platform.status}</span>
                    <span className="text-xs font-mono text-muted-foreground uppercase">0{platforms.indexOf(platform) + 1}</span>
                </div>
                
                <div>
                  <h3 className="text-4xl md:text-6xl text-white font-light mb-4">{platform.name}</h3>
                  <p className="text-lg text-muted-foreground uppercase tracking-widest mb-8">{platform.tag}</p>
                  <div className="h-[1px] w-full bg-white/10 mb-8"></div>
                  <p className="text-xl text-gray-300 font-light leading-relaxed max-w-2xl">
                    {platform.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Platforms;
