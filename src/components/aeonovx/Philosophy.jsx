import React from 'react';

const Philosophy = () => {
  return (
    <section className="bg-background text-foreground border-b border-border">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 border-x border-border">

        {/* Left Info Column */}
        <div className="lg:col-span-4 p-6 md:p-12 border-b lg:border-b-0 lg:border-r border-border flex flex-col">
          <p className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground mb-8">
            003 — Architecture
          </p>

          <div className="mt-auto hidden lg:block">
            <div className="w-full h-px bg-border my-6"></div>
            <div className="w-full h-px bg-border my-6 opacity-50"></div>
            <div className="w-full h-px bg-border my-6 opacity-25"></div>
          </div>
        </div>

        {/* Right Content Column */}
        <div className="lg:col-span-8 p-6 md:p-12 xl:p-24 bg-secondary">
          <h3 className="text-3xl md:text-5xl font-serif text-foreground mb-16 leading-[1.2] max-w-3xl">
            The world is not short of technology. <br />
            It is short of technology that understands people.
          </h3>

          <div className="space-y-8 text-lg text-muted-foreground leading-relaxed max-w-2xl">
            <p>
              Most platforms are built around what technology can do. We build around what people actually need — the simple, human desire to feel oriented in an increasingly complex world.
            </p>
            <p>
              At AeonovX, we do not start with a market gap. We start with a friction point — the confusion of a system, the loneliness of a crowd. We ask what an architecture would need to be to resolve that state. Then we engineer it.
            </p>
            <p>
              OwnPager comes from the friction of arriving somewhere new. GoZeroing comes from the friction of asking the same question and never building context.
            </p>
            <p className="text-foreground font-medium pt-8 border-t border-border">
              Both systems exist because the friction was too familiar to ignore.
            </p>
          </div>
        </div>
      </div>

      {/* Manifesto Pull Quote - Stark, Typographic */}
      <div className="max-w-[1400px] mx-auto border-x border-t border-border bg-foreground text-background py-32 px-6">
        <blockquote className="text-3xl md:text-5xl lg:text-7xl font-serif max-w-5xl mx-auto text-center leading-[1.1]">
          We are not building for the world as it is. <br className="hidden md:block" />
          We are building for the world that is becoming.
        </blockquote>
      </div>
    </section>
  );
};

export default Philosophy;
