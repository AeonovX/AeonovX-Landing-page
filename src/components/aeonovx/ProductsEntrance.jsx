import React from 'react';
import { motion } from 'framer-motion';

const ProductsEntrance = () => {
    return (
        <section className="py-40 bg-black text-white px-6 md:px-20 flex flex-col items-center justify-center text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: "easeOut" }}
            >
                <h2 className="text-4xl md:text-6xl font-serif tracking-tight mb-4">
                    TWO PLATFORMS.
                </h2>
                <p className="text-xl md:text-3xl font-light text-white/50">
                    One studio. One point of view.
                </p>
            </motion.div>
        </section>
    );
};

export default ProductsEntrance;
