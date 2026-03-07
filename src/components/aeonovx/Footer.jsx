import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, AlertCircle } from 'lucide-react';

const Footer = () => {
  const [status, setStatus] = useState("Initializing...");
  const [latency, setLatency] = useState("");
  
  // Subscription State
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState("idle"); // idle, loading, success, error
  const [subMessage, setSubMessage] = useState("");

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/system-status`);
        if (response.data && response.data.length > 0) {
            const allOperational = response.data.every(s => s.status === "Operational");
            setStatus(allOperational ? "Operational" : "Degraded");
            
            const latencies = response.data.map(s => parseInt(s.latency));
            const avg = Math.round(latencies.reduce((a, b) => a + b, 0) / latencies.length);
            setLatency(`${avg}ms`);
        }
      } catch (error) {
        // console.error("Status fetch failed", error);
        setStatus("Offline");
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = async (e) => {
      e.preventDefault();
      if (!email) return;
      
      setSubStatus("loading");
      try {
          await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/subscribe`, { email });
          setSubStatus("success");
          setSubMessage("Neural link established.");
          setEmail("");
      } catch (error) {
          setSubStatus("error");
          setSubMessage("Connection refused. Try again.");
      }
      
      // Reset status after 3 seconds
      setTimeout(() => {
          if (subStatus === 'success' || subStatus === 'error') {
            setSubStatus("idle");
            setSubMessage("");
          }
      }, 3000);
  };

  return (
    <footer className="bg-black py-20 px-6 md:px-20 border-t border-white/10">
      
      {/* Top Section: Newsletter & Main Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
          <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-6">AEONOVX</h2>
              <p className="text-muted-foreground max-w-md leading-relaxed mb-8">
                  Building the foundational layers for machine intelligence. 
                  Architectural. Restrained. Timeless.
              </p>
              
              {/* Subscribe Form */}
              <div className="max-w-md">
                  <p className="text-xs uppercase tracking-widest text-white mb-4">Join the Network</p>
                  <form onSubmit={handleSubscribe} className="relative">
                      <input 
                        type="email" 
                        placeholder="Enter your email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={subStatus === 'success'}
                        className="w-full bg-zinc-900/50 border border-white/20 text-white px-4 py-3 pr-12 focus:outline-none focus:border-white transition-colors"
                      />
                      <button 
                        type="submit" 
                        disabled={subStatus === 'loading' || subStatus === 'success'}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded-full transition-colors text-white"
                      >
                          {subStatus === 'loading' ? (
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          ) : subStatus === 'success' ? (
                              <Check size={16} />
                          ) : subStatus === 'error' ? (
                              <AlertCircle size={16} className="text-red-500" />
                          ) : (
                              <ArrowRight size={16} />
                          )}
                      </button>
                  </form>
                  <AnimatePresence>
                    {subMessage && (
                        <motion.p 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className={`text-xs mt-2 ${subStatus === 'error' ? 'text-red-500' : 'text-green-500'}`}
                        >
                            {subMessage}
                        </motion.p>
                    )}
                  </AnimatePresence>
              </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
               <div>
                   <h4 className="text-white font-medium mb-4">Platform</h4>
                   <ul className="space-y-2 text-sm text-muted-foreground">
                       <li><a href="#" className="hover:text-white transition-colors">Gozeroing</a></li>
                       <li><a href="#" className="hover:text-white transition-colors">iTethr</a></li>
                       <li><a href="#" className="hover:text-white transition-colors">XSeven</a></li>
                   </ul>
               </div>
               <div>
                   <h4 className="text-white font-medium mb-4">Research</h4>
                   <ul className="space-y-2 text-sm text-muted-foreground">
                       <li><a href="#" className="hover:text-white transition-colors">Publications</a></li>
                       <li><a href="#" className="hover:text-white transition-colors">Neural Grid</a></li>
                       <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                   </ul>
               </div>
               <div>
                   <h4 className="text-white font-medium mb-4">Legal</h4>
                   <ul className="space-y-2 text-sm text-muted-foreground">
                       <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                       <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                   </ul>
               </div>
          </div>
      </div>
      
      {/* Bottom Section: Status */}
      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-600">
        <p>&copy; 2025 Aeonovx Systems. All rights reserved.</p>

      </div>
    </footer>
  );
};

export default Footer;
