import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    const pillars = [
        {
            title: "Platform Thinking",
            description: "We build ecosystems, not features."
        },
        {
            title: "Intelligent Design",
            description: "Technology that feels like it understands you."
        },
        {
            title: "Long Arc",
            description: "Products built to outlast the moment they were born in."
        }
    ];

    return (
        <section id="about" className="py-32 px-6 md:px-20 bg-white text-black">
            <div className="max-w-7xl mx-auto">
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-xs font-bold tracking-[0.2em] uppercase text-black/50 mb-16"
                >
                    What we are
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 mb-32">
                    {/* Left Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-serif leading-[1.2]">
                            A studio that builds before the brief exists.
                        </h2>
                    </motion.div>

                    {/* Right Column */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-8 text-lg text-black/70 leading-relaxed font-light"
                    >
                        <p>
                            AeonovX is a technology product studio. We build platforms that do not yet have a clear category — because the most interesting problems rarely do.
                        </p>
                        <p>
                            We start from behaviour, not features. From where people are going, not where they are. Our work sits at the intersection of intelligent systems, social technology, and the design of digital experience — built in Riga, made for everywhere.
                        </p>
                        <p>
                            Everything we build begins the same way: a question worth asking, pursued long enough to become a platform.
                        </p>
                    </motion.div>
                </div>

                {/* Three Pillars */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {pillars.map((pillar, index) => (
                        <motion.div
                            key={pillar.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 * index }}
                            className="border-t border-black/10 pt-6"
                        >
                            <h3 className="text-lg font-medium mb-3">{pillar.title}</h3>
                            <p className="text-black/60 text-sm leading-relaxed">{pillar.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
