import React from 'react';
import { motion } from 'framer-motion';

const CredibilityStrip = () => {
    const facts = [
        { value: "2", label: "Platforms in active development" },
        { value: "Riga", label: "Headquartered in Latvia, EU" },
        { value: "2026", label: "First product launch target" } // Updated to 2026 based on document date
    ];

    return (
        <section className="py-24 bg-white text-black px-6 md:px-20 border-b border-black/5">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12 md:gap-8 items-start md:items-center">
                {facts.map((fact, index) => (
                    <motion.div
                        key={fact.label}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="flex flex-col"
                    >
                        <span className="text-4xl md:text-5xl font-serif mb-2">{fact.value}</span>
                        <span className="text-sm font-medium text-black/50 uppercase tracking-widest max-w-[200px]">{fact.label}</span>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default CredibilityStrip;
