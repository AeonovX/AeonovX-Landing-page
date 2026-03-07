import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section id="contact" className="py-32 bg-white text-black px-6 md:px-20">
            <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-xs font-bold tracking-[0.2em] uppercase text-black/40 mb-12"
                >
                    Contact
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl md:text-6xl font-serif tracking-tight mb-8"
                >
                    If you see what we see, let's talk.
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-lg md:text-xl text-black/60 font-light max-w-2xl mb-16 leading-relaxed"
                >
                    AeonovX is open to partnerships, investment conversations, and collaborations that align with our work. We do not respond to noise — but we do respond to genuine curiosity.
                </motion.p>

                <motion.a
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    href="mailto:contact@aeonovx.com"
                    className="text-3xl md:text-5xl lg:text-7xl font-light hover:text-black/60 transition-colors border-b-2 border-transparent hover:border-black/20 pb-2"
                >
                    contact@aeonovx.com
                </motion.a>
            </div>
        </section>
    );
};

export default Contact;
