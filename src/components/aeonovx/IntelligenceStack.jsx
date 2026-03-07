import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';

const stackItems = [
  {
    title: "Neural Foundations",
    description: "The bedrock of our architecture. Optimized tensor operations and custom kernels designed for massive-scale parallelism.",
    stat: "100T OPS"
  },
  {
    title: "Transformer Reasoning",
    description: "Advanced attention mechanisms that allow for context windows spanning gigabytes of data with near-zero latency.",
    stat: "4M Context"
  },
  {
    title: "Memory Layers",
    description: "Persistent, vector-based long-term storage that gives our systems a sense of time and continuity.",
    stat: "∞ Recall"
  },
  {
    title: "Orchestration Logic",
    description: "The executive function managing multi-agent systems and resource allocation across the neural grid.",
    stat: "Low Latency"
  },
  {
    title: "Deployment & Scale",
    description: "Global distribution. Edge-optimized inference. Systems that grow stronger as they scale.",
    stat: "Global"
  }
];

const IntelligenceStack = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
        const length = stackItems.length;
        const step = 1 / length;
        // Adding a small buffer to ensure the last item is reachable
        const index = Math.min(
            Math.floor(latest / step),
            length - 1
        );
        setActiveIndex(index);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-background">
      <div className="sticky top-0 h-screen flex flex-col lg:flex-row items-center justify-center overflow-hidden px-6 lg:px-20">
        
        {/* Background Grid - Subtle */}
        <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
        </div>

        {/* Left: Indicator (Hidden on small mobile, visible on desktop) */}
        <div className="hidden lg:flex w-1/2 relative z-10 flex-col justify-center h-full pl-10">
           <h2 className="text-sm uppercase tracking-widest text-muted-foreground mb-16">The Intelligence Stack</h2>
           
           <div className="space-y-8">
                {stackItems.map((item, i) => (
                    <motion.div 
                        key={i}
                        className="flex items-center gap-6 cursor-pointer group"
                        animate={{ opacity: activeIndex === i ? 1 : 0.3 }}
                    >
                        <span className="text-xs font-mono text-zinc-500">0{i + 1}</span>
                        <div className={`h-[1px] bg-white transition-all duration-500 ${activeIndex === i ? 'w-16' : 'w-6 group-hover:w-10'}`}></div>
                        <h3 className={`text-2xl font-light uppercase tracking-wider transition-colors duration-300 ${activeIndex === i ? 'text-white' : 'text-zinc-500'}`}>
                            {item.title}
                        </h3>
                    </motion.div>
                ))}
           </div>
        </div>

        {/* Right: Content Card (Centered on mobile) */}
        <div className="w-full lg:w-1/2 relative z-10 h-full flex items-center justify-center lg:justify-start lg:pl-20">
             {/* 
                Fix: Using a fixed container size to prevent layout shift 
                and ensuring relative positioning context is correct 
             */}
             <div className="relative w-full max-w-md aspect-[4/3] md:aspect-auto md:h-[400px]">
                 {stackItems.map((item, i) => (
                    <motion.div
                        key={i}
                        className="absolute inset-0 flex flex-col justify-between p-8 md:p-12 border border-white/10 bg-[#0A0A0A] shadow-2xl"
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ 
                            opacity: activeIndex === i ? 1 : 0,
                            y: activeIndex === i ? 0 : 50,
                            scale: activeIndex === i ? 1 : 0.9,
                            zIndex: activeIndex === i ? 10 : 0
                        }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} // smooth easeOutExpo-ish
                        style={{ pointerEvents: activeIndex === i ? 'auto' : 'none' }}
                    >
                        {/* Top: Stat & Icon */}
                        <div className="flex justify-between items-start">
                             <div className="w-12 h-12 border border-white/20 flex items-center justify-center rounded-full bg-white/5">
                                <div className={`w-1.5 h-1.5 bg-white rounded-full ${activeIndex === i ? 'animate-pulse' : ''}`}></div>
                             </div>
                             <span className="font-mono text-xs border border-white/10 px-3 py-1.5 text-zinc-400 bg-black uppercase tracking-wider">
                                {item.stat}
                             </span>
                        </div>
                        
                        {/* Bottom: Content */}
                        <div>
                            {/* Mobile Title (visible since Left side is hidden on mobile) */}
                            <h3 className="lg:hidden text-2xl text-white font-medium mb-4">{item.title}</h3>
                            
                            <p className="text-lg md:text-xl text-zinc-400 leading-relaxed font-light">
                                {item.description}
                            </p>
                        </div>

                        {/* Decor Corner */}
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/20"></div>
                    </motion.div>
                 ))}
             </div>
        </div>

      </div>
    </div>
  );
};

export default IntelligenceStack;
