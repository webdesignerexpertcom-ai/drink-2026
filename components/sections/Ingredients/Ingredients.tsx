"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function Ingredients() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section ref={containerRef} className="py-32 bg-black text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        <div className="relative h-[600px] flex items-center justify-center">
           <motion.div style={{ rotate, y }} className="relative w-full h-full">
            <Image
              src="/images/ingredients.png"
              alt="Floating Ingredients"
              fill
              className="object-contain"
            />
          </motion.div>
          
          {/* Decorative floating labels */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-1/4 -left-10 bg-accent text-white px-6 py-2 rounded-full font-black text-xl -rotate-12"
          >
            REAL FRUIT
          </motion.div>
          <motion.div 
             animate={{ y: [0, 10, 0] }}
             transition={{ duration: 5, repeat: Infinity }}
            className="absolute bottom-1/4 -right-10 bg-secondary text-white px-6 py-2 rounded-full font-black text-xl rotate-12"
          >
            ZERO SUGAR
          </motion.div>
        </div>

        <div className="relative z-10">
          <motion.h2 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-black mb-12 leading-none"
          >
            BORN <br />
            IN THE <br />
            <span className="text-secondary italic">WILD.</span>
          </motion.h2>
          
          <div className="space-y-12">
            {[
              { title: "Sourced with Love", desc: "We only pick the ripest fruits from sustainable farms across India." },
              { title: "Cold Pressed Magic", desc: "No heat, no oxidation. We keep the nutrients alive and kicking." },
              { title: "Glass Only", desc: "We hate plastic. Our bottles are 100% recyclable glass." }
            ].map((item, i) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group cursor-default"
              >
                <div className="flex items-center gap-6 mb-2">
                  <span className="text-4xl font-black text-accent/50 group-hover:text-accent transition-colors">0{i+1}</span>
                  <h3 className="text-3xl font-black">{item.title}</h3>
                </div>
                <p className="text-xl text-white/50 pl-16 max-w-md group-hover:text-white transition-colors">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Background grain effect */}
      <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </section>
  );
}
