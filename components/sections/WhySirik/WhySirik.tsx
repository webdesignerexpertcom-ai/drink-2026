"use client";

import { motion } from "framer-motion";
import { Leaf, Zap, ShieldCheck } from "lucide-react";

const BENEFITS = [
  {
    icon: Leaf,
    title: "100% RAW",
    desc: "Straight from the farm. No labs, no chemistry sets, just real fruit.",
    rotate: "-rotate-2",
  },
  {
    icon: Zap,
    title: "VIBE BOOST",
    desc: "Natural caffeine from green tea to keep you moving without the crash.",
    rotate: "rotate-3",
  },
  {
    icon: ShieldCheck,
    title: "CLEAN AF",
    desc: "No preservatives. No added sugar. No fake colors. Just pure soul.",
    rotate: "-rotate-1",
  },
];

export default function WhySirik() {
  return (
    <section id="benefits" className="py-32 px-6 bg-primary-bg overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-6xl md:text-9xl font-black text-brand-text mb-6 tracking-tighter">
            WHY <span className="text-accent underline decoration-secondary">SIRIK?</span>
          </h2>
          <p className="text-2xl font-bold text-brand-text/60 italic max-w-2xl mx-auto">
             Because your body deserves a drink that doesn&apos;t lie to it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {BENEFITS.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`p-12 rounded-[50px] bg-white shadow-soft ${benefit.rotate} hover:rotate-0 transition-transform duration-500`}
            >
              <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-8">
                <benefit.icon size={40} className="text-accent" strokeWidth={2.5} />
              </div>
              <h3 className="text-4xl font-black text-brand-text mb-4">{benefit.title}</h3>
              <p className="text-lg text-brand-text/70 leading-relaxed font-medium">
                {benefit.desc}
              </p>
            </motion.div>
          ))}
        </div>
        
        {/* Floating background text */}
        <div className="absolute left-0 w-full h-full pointer-events-none -z-10 select-none opacity-[0.03]">
          <div className="text-[200px] font-black whitespace-nowrap -rotate-12 transform translate-y-1/2">
            NO JUNK NO JUNK NO JUNK
          </div>
        </div>
      </div>
    </section>
  );
}
