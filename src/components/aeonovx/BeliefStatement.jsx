import React from 'react';
import { motion } from 'framer-motion';

const BeliefStatement = () => {
    return (
        <section className="relative min-h-[70vh] flex flex-col items-center justify-center bg-black text-white px-6 md:px-20 py-32 border-b border-white/5">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="max-w-4xl text-center"
            >
                <p className="text-white/50 text-xs md:text-sm tracking-[0.3em] uppercase mb-8">
                    We Believe
                </p>
                <h2 className="text-4xl md:text-6xl font-serif leading-tight">
                    The most important platforms haven't been built yet.
                </h2>
            </motion.div>
        </section>
    );
};

export default BeliefStatement;
