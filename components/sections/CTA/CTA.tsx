"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function CTA() {
  return (
    <section className="py-32 px-6 bg-accent overflow-hidden relative">
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-7xl md:text-[120px] font-black text-white leading-none mb-12 tracking-tighter"
        >
          REFRESH <br />
          YOUR <span className="text-primary-bg italic underline">LIFE.</span>
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row justify-center gap-6"
        >
          <Link href="/checkout">
            <Button size="lg" className="bg-white text-accent hover:bg-primary-bg hover:text-secondary">
              Get Your Pack Now
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-accent">
            Find in Stores
          </Button>
        </motion.div>
      </div>

      {/* Decorative background stripes */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        {Array.from({ length: 10 }).map((_, i) => (
          <div 
            key={i}
            className="h-full w-4 bg-white absolute top-0"
            style={{ left: `${i * 12}%`, transform: 'skewX(-20deg)' }}
          />
        ))}
      </div>
    </section>
  );
}
