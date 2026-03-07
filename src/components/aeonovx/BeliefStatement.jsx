import React from 'react';

const BeliefStatement = () => {
    return (
        <section className="relative min-h-[50vh] flex flex-col items-center justify-center bg-foreground text-background px-6 md:px-12 py-32 border-y border-border">
            <div className="max-w-[1400px] w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-3">
                    <p className="font-mono text-sm tracking-widest uppercase opacity-50">
                        001 — Core Thesis
                    </p>
                </div>
                <div className="md:col-span-9">
                    <h2 className="text-4xl md:text-6xl font-serif leading-[1.1] max-w-4xl">
                        The most important platforms haven't been built yet.
                    </h2>
                </div>
            </div>
        </section>
    );
};

export default BeliefStatement;
