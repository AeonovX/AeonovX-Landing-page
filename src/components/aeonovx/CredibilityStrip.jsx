import React from 'react';

const CredibilityStrip = () => {
    const facts = [
        { value: "02", label: "Platforms Active", meta: "SYS.VAL" },
        { value: "RIGA", label: "EU Operations Base", meta: "GEO.LOC" },
        { value: "2026", label: "V1 Deployment", meta: "TIME.ST" }
    ];

    return (
        <section className="bg-background text-foreground border-b border-border">
            <div className="max-w-[1400px] mx-auto border-x border-border grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
                {facts.map((fact) => (
                    <div key={fact.label} className="p-8 flex flex-col group hover:bg-secondary transition-colors duration-300">
                        <div className="flex justify-between items-start mb-12">
                            <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">{fact.meta}</span>
                            <div className="w-2 h-2 rounded-full bg-border group-hover:bg-foreground transition-colors"></div>
                        </div>

                        <span className="text-5xl md:text-6xl font-serif mb-4">{fact.value}</span>
                        <span className="text-sm font-medium uppercase tracking-widest">{fact.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CredibilityStrip;
