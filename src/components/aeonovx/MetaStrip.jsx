import React from 'react';

const MetaStrip = () => {
    const blocks = [
        { label: "COMPANY", value: "AeonovX SIA" },
        { label: "FOUNDED", value: "2024" },
        { label: "PRODUCTS", value: "2 in development" },
        { label: "BASED IN", value: "Riga, Latvia, EU" }
    ];

    return (
        <section className="w-full border-b border-white/10 bg-black/50">
            <div className="grid grid-cols-2 md:grid-cols-4 max-w-[1400px] mx-auto">
                {blocks.map((block, index) => (
                    <div
                        key={block.label}
                        className={`p-8 md:p-12 border-white/10 ${index !== blocks.length - 1 ? 'md:border-r' : ''} ${index % 2 === 0 ? 'border-r md:border-r' : ''} ${index < 2 ? 'border-b md:border-b-0' : ''}`}
                    >
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-3">{block.label}</p>
                        <p className="text-lg md:text-xl font-medium tracking-wide text-white">{block.value}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default MetaStrip;
