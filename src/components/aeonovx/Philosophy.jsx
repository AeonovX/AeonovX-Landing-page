import React from 'react';
import { motion } from 'framer-motion';

const Philosophy = () => {
  return (
    <section className="py-32 bg-background text-white px-6 md:px-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-32 pb-32">
        {/* Left Column */}
        <div className="md:w-1/3">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-[0.2em] uppercase text-white/50 mb-8"
          >
            How we think
          </motion.p>
        </div>

        {/* Right Column */}
        <div className="md:w-2/3">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-serif text-white/90 mb-12 leading-[1.2]"
          >
            The world is not short of technology. It is short of technology that understands people.
          </motion.h3>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8 text-lg font-light text-white/60 leading-relaxed max-w-3xl"
          >
            <p>
              Most platforms are built around what technology can do. We build around what people actually need — the simple, human desire to feel oriented in an increasingly complex world.
            </p>
            <p>
              At AeonovX, we do not start with a market gap. We start with a feeling — the friction of a moment, the confusion of a system, the loneliness of a crowd. We ask what a platform would need to be to make that better. Then we build it.
            </p>
            <p>
              OwnPager comes from the feeling of arriving somewhere new and not knowing where the life is. GoZeroing comes from the feeling of asking the same question a hundred different ways and never quite getting the answer you were looking for.
            </p>
            <p>
              Both platforms exist because the feeling was too familiar to ignore.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Manifesto Pull Quote */}
      <div className="relative py-32 border-t border-white/10 flex items-center justify-center text-center overflow-hidden">
        {/* Background Image */}
        <img src="/images/abstract.png" alt="Abstract Architecture" className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background pointer-events-none" />

        <motion.blockquote
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative z-10 text-4xl md:text-6xl lg:text-7xl font-serif italic font-light max-w-5xl leading-[1.1] text-white/90 px-6"
        >
          "We are not building for the world as it is. We are building for the world that is becoming."
        </motion.blockquote>
      </div>
    </section>
  );
};

export default Philosophy;
