import React from 'react';
import { motion } from 'framer-motion';

const Products = () => {
    const products = [
        {
            number: "01",
            name: "OwnPager",
            tagline: "Your city has more to say.",
            description: "OwnPager is a social utility platform that reimagines how people connect with the places around them. Not a map. Not a directory. Something closer to a living layer on top of your city — where local moments, places, and communities become discoverable, shareable, and real. We built OwnPager because cities are more interesting than the apps that describe them.",
            status: "In development — launching 2026", // Updated to 2026 for realism based on document date
            image: "/images/ownpager.png"
        },
        {
            number: "02",
            name: "GoZeroing",
            tagline: "Intelligence that remembers where you left off.",
            description: "GoZeroing is a memory-aware conversational intelligence platform. While most AI tools answer questions and forget them, GoZeroing builds context over time — so every conversation becomes part of a longer, more coherent understanding. This is not a chatbot. It is a thinking environment. A place where your questions accumulate into clarity.",
            status: "Experimental platform — actively evolving",
            image: "/images/gozeroing.png"
        }
    ];

    return (
        <section id="products" className="py-32 px-6 md:px-20 bg-white text-black border-b border-black/5">
            <div className="max-w-7xl mx-auto">
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-xs font-bold tracking-[0.2em] uppercase text-black/50 mb-32"
                >
                    Products developed by AeonovX
                </motion.p>

                <div className="space-y-40">
                    {products.map((product, index) => (
                        <div key={product.name} className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
                            {/* Product Info */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="col-span-1 md:col-span-8 flex flex-col justify-center"
                            >
                                <div className="flex items-baseline gap-4 mb-4 text-black/40 text-sm tracking-[0.2em]">
                                    <span>{product.number}</span>
                                    <span>/</span>
                                    <span>{product.name}</span>
                                </div>

                                <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight leading-[1.1] mb-8">
                                    {product.tagline}
                                </h3>

                                <p className="text-lg text-black/70 mb-12 max-w-2xl leading-relaxed font-light">
                                    {product.description}
                                </p>

                                <div className="mt-auto">
                                    <p className="text-xs uppercase tracking-widest text-black/50 mb-2">Status</p>
                                    <p className="font-medium text-sm border border-black/10 inline-block px-4 py-2 rounded-full">{product.status}</p>
                                </div>
                            </motion.div>

                            {/* Product Visual */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.2 }}
                                className={`col-span-1 md:col-span-4 aspect-[4/5] object-cover bg-black relative overflow-hidden flex items-center justify-center p-4 ${index % 2 === 0 ? 'md:order-last' : 'md:order-first'}`}
                            >
                                <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-700 hover:scale-105" />
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Products;
