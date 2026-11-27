import React from 'react';

const About = () => {
    const pillars = [
        {
            id: "P.01",
            title: "Platform Thinking",
            description: "We don't ship features. We build ecosystems. A product solves a problem. A platform changes a behaviour."
        },
        {
            id: "P.02",
            title: "Intelligent Design",
            description: "Technology should feel like it understands you. Not the other way around. Invisible complexity enabling sheer simplicity."
        },
        {
            id: "P.03",
            title: "Long Arc",
            description: "We don't optimise for quarters. Our architectures are built to outlast the moment they were born in."
        }
    ];

    return (
        <section id="about" className="py-32 px-6 md:px-12 bg-background border-b border-border">
            <div className="max-w-[1400px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 mb-32 border-b border-border pb-32">
                    {/* Left Column */}
                    <div className="md:col-span-5 md:pr-12">
                        <p className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground mb-12">
                            002 — Structural Definition
                        </p>
                        <h2 className="text-4xl md:text-5xl font-serif leading-[1.1] text-foreground">
                            A studio that builds before the brief exists.
                        </h2>
                    </div>

                    {/* Right Column */}
                    <div className="md:col-span-7 flex flex-col justify-end space-y-8 text-lg text-muted-foreground leading-relaxed">
                        <p>
                            AeonovX is a technology product studio. We don't wait for briefs. We build platforms that don't yet have a clear category — because the most interesting problems rarely do.
                        </p>
                        <p>
                            We start from behaviour, not features. From where people are going, not where they are. Our work sits at the intersection of intelligent systems, social technology, and the design of digital experience — engineered in Riga, made for everywhere.
                        </p>
                        <p>
                            Everything we build begins the same way: a question worth asking, pursued long enough to become structural.
                        </p>
                    </div>
                </div>

                {/* Three Pillars Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
                    {pillars.map((pillar) => (
                        <div key={pillar.id} className="pt-12 md:pt-0 md:pl-12 first:md:pl-0 pb-12 md:pb-0 md:pr-12 last:md:pr-0">
                            <div className="flex justify-between items-start mb-12">
                                <h3 className="text-xl font-serif text-foreground leading-[1.2]">{pillar.title}</h3>
                                <span className="font-mono text-xs text-muted-foreground">{pillar.id}</span>
                            </div>
                            <p className="text-muted-foreground text-sm leading-relaxed">{pillar.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
