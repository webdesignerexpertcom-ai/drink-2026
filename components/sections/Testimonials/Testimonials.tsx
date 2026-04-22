"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const REVIEWS = [
  {
    text: "Finally a drink that doesn't taste like medicine but is actually good for me. Mango Madness is my life now.",
    author: "Rohan M.",
    pos: "top-0 left-0",
    rotate: "-rotate-3",
  },
  {
    text: "The branding is chaotic and I love it. Berry Rebel is the morning kick I needed.",
    author: "Ananya S.",
    pos: "top-20 right-0",
    rotate: "rotate-2",
  },
  {
    text: "Zero sugar but 100% taste. Lime Lightning is electric. Literally.",
    author: "Vikram K.",
    pos: "bottom-0 left-20",
    rotate: "rotate-1",
  },
  {
    text: "Sirik is the only beverage brand that actually feels like it's from this decade.",
    author: "Priya D.",
    pos: "bottom-10 right-20",
    rotate: "-rotate-2",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto relative min-h-[800px]">
        <div className="text-center mb-40">
          <h2 className="text-5xl md:text-8xl font-black text-brand-text mb-4">
            HEAR THE <br />
            <span className="text-accent underline decoration-secondary">NOISE.</span>
          </h2>
          <p className="text-xl font-bold text-brand-text/50">Real talk from real rebels.</p>
        </div>

        <div className="relative h-full">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className={`md:absolute ${review.pos} p-10 bg-primary-bg rounded-[30px] max-w-sm shadow-soft ${review.rotate} hover:rotate-0 hover:scale-105 transition-all duration-300 mb-8 md:mb-0`}
            >
              <Quote className="text-accent mb-6 w-12 h-12 opacity-30" />
              <p className="text-xl font-bold text-brand-text mb-6 leading-tight">
                &quot;{review.text}&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/20" />
                <span className="font-black uppercase tracking-widest text-sm">{review.author}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
