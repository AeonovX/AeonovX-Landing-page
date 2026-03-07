import React from 'react';

const Products = () => {
    const products = [
        {
            id: "ID.OP.01",
            number: "01",
            name: "OwnPager",
            tagline: "Your city has more to say.",
            description: "OwnPager is a social utility platform that reimagines how people connect with the places around them. Not a map. Not a directory. Something closer to a living layer on top of your city — where local moments, places, and communities become discoverable, shareable, and real. We built OwnPager because cities are more interesting than the apps that describe them.",
            status: "In development — launching 2026",
            tags: ["Social Utility", "Location Graph", "Real-time Node"]
        },
        {
            id: "ID.GZ.02",
            number: "02",
            name: "GoZeroing",
            tagline: "Intelligence that remembers where you left off.",
            description: "GoZeroing is a memory-aware conversational intelligence platform. While most AI tools answer questions and forget them, GoZeroing builds context over time — so every conversation becomes part of a longer, more coherent understanding. This is not a chatbot. It is a thinking environment. A place where your questions accumulate into clarity.",
            status: "Experimental platform — actively evolving",
            tags: ["Machine Intelligence", "Persistent Memory", "Language Model"]
        }
    ];

    return (
        <section id="products" className="bg-background text-foreground border-b border-border">
            <div className="max-w-[1400px] mx-auto border-x border-border">
                {products.map((product, index) => (
                    <div key={product.name} className={`grid grid-cols-1 lg:grid-cols-12 ${index !== products.length - 1 ? 'border-b border-border' : ''}`}>

                        {/* Text Content */}
                        <div className="lg:col-span-7 p-6 md:p-12 xl:p-24 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-border">
                            <div className="flex justify-between items-start mb-16">
                                <div className="flex gap-4 font-mono text-sm">
                                    <span className="text-foreground">{product.number}</span>
                                    <span className="text-muted-foreground">/</span>
                                    <span className="text-foreground">{product.name}</span>
                                </div>
                                <span className="font-mono text-xs tracking-widest text-muted-foreground">{product.id}</span>
                            </div>

                            <h3 className="text-4xl md:text-5xl font-serif tracking-tight leading-[1.1] mb-8">
                                {product.tagline}
                            </h3>

                            <p className="text-lg text-muted-foreground mb-16 max-w-2xl leading-relaxed">
                                {product.description}
                            </p>

                            <div className="mt-auto space-y-8">
                                <div>
                                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">Status</p>
                                    <p className="font-medium text-sm border border-border inline-block px-4 py-2 uppercase">{product.status}</p>
                                </div>

                                <div>
                                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">Parameters</p>
                                    <div className="flex gap-2 flex-wrap">
                                        {product.tags.map(tag => (
                                            <span key={tag} className="text-xs bg-secondary text-secondary-foreground px-2 py-1">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Data/Code Abstract Representation (Replaces Images) */}
                        <div className="lg:col-span-5 bg-secondary flex flex-col p-6 min-h-[400px] md:min-h-auto relative overflow-hidden group">
                            <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none z-0"></div>

                            <div className="relative z-10 flex justify-between items-start w-full font-mono text-[10px] text-muted-foreground uppercase opacity-50">
                                <span>SYS.RENDER</span>
                                <span>VIEW_0{index + 1}</span>
                            </div>

                            <div className="flex-grow flex items-center justify-center relative z-10 w-full h-full">
                                {/* Minimalist geometry representing the product without using images */}
                                {index === 0 ? (
                                    <div className="w-48 h-48 border border-foreground rounded-full flex items-center justify-center transition-transform duration-700 group-hover:scale-95">
                                        <div className="w-24 h-24 border border-foreground rounded-full flex items-center justify-center">
                                            <div className="w-2 h-2 bg-foreground rounded-full"></div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="w-48 h-48 border border-foreground flex items-center justify-center transition-transform duration-700 group-hover:rotate-45">
                                        <div className="w-32 h-32 border border-foreground/50 transition-transform duration-700 group-hover:-rotate-90"></div>
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>
                ))}
            </div>
        </section>
    );
};

export default Products;
