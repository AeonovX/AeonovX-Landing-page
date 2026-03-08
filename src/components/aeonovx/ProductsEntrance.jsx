import React from 'react';
import { motion } from 'framer-motion';

const ProductsEntrance = () => {
    return (
        <section className="bg-foreground text-background px-6 md:px-12 flex flex-col items-center justify-center text-center border-y border-border">
            <div className="w-full max-w-[1400px] border-l border-r border-border min-h-[40vh] flex flex-col items-center justify-center py-20">
                <div className="border border-border p-8 inline-block mb-12">
                    <span className="font-mono text-xs tracking-[0.3em] uppercase opacity-50 block mb-2">Portfolio</span>
                    <span className="font-serif text-2xl">ACTIVE SYSTEMS</span>
                </div>

                <h2 className="text-4xl md:text-5xl font-serif tracking-tight mb-4 max-w-2xl leading-[1.1]">
                    TWO PLATFORMS. <br />
                    ONE STUDIO. ONE POINT OF VIEW.
                </h2>
            </div>
        </section>
    );
};

export default ProductsEntrance;
