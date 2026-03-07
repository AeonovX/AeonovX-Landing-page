import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Header = () => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-20 transition-all duration-500 ${
        isScrolled ? 'py-4 bg-black/50 backdrop-blur-md border-b border-white/5' : 'py-8 bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-white">AEONOVX</span>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex items-center gap-8">
            {['Vision', 'Ecosystem', 'Research'].map((item) => (
                <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`}
                    className="text-sm font-medium text-muted-foreground hover:text-white transition-colors uppercase tracking-widest"
                >
                    {item}
                </a>
            ))}
            <button className="text-sm font-medium text-black bg-white px-5 py-2 rounded-full hover:bg-zinc-200 transition-colors uppercase tracking-wide">
                Access
            </button>
        </nav>

        {/* Mobile Menu Icon (Placeholder) */}
        <div className="md:hidden text-white">
            <div className="w-6 h-0.5 bg-white mb-1.5"></div>
            <div className="w-6 h-0.5 bg-white"></div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
