import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="bg-background text-foreground border-b border-border">
            <div className="max-w-[1400px] mx-auto border-x border-border grid grid-cols-1 lg:grid-cols-12 min-h-[50vh]">

                {/* Left empty/structural col */}
                <div className="hidden lg:flex lg:col-span-4 border-r border-border p-12 flex-col justify-between">
                    <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">004 — Access</span>
                    <div className="space-y-2">
                        <div className="w-full h-px bg-border"></div>
                        <div className="w-[80%] h-px bg-border"></div>
                        <div className="w-[60%] h-px bg-border"></div>
                    </div>
                </div>

                {/* Content Col */}
                <div className="lg:col-span-8 p-6 md:p-12 xl:p-24 flex flex-col justify-center bg-secondary">
                    <h2 className="text-4xl md:text-5xl font-serif tracking-tight mb-8">
                        Work with us.
                    </h2>

                    <p className="text-lg text-muted-foreground max-w-2xl mb-16 leading-relaxed">
                        We are selective about the conversations we enter — but open to the right ones. If you see something structural in what we're building, reach out.
                    </p>

                    <div className="mt-auto">
                        <span className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">Direct Channel</span>
                        <a
                            href="mailto:info@aeonovx.com"
                            className="text-2xl md:text-4xl lg:text-5xl font-serif hover:opacity-50 transition-opacity border-b border-foreground pb-2 inline-block"
                        >
                            info@aeonovx.com
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
