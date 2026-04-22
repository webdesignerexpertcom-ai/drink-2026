"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      {/* Background Animated Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [-20, 20, -20],
            y: [-20, 20, -20],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-10 w-64 h-64 bg-secondary/30 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative z-10">
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[75px] md:text-[90px] font-black leading-[0.9] text-brand-text mb-6"
          >
            REFRESH <br />
            <span className="text-accent italic">WITHOUT</span> <br />
            REGRET.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-brand-text/80 mb-10 max-w-lg leading-relaxed"
          >
            Premium, bold, and slightly chaotic. Sirik is the drink for those who 
            don&apos;t follow the rules of health. Zero junk, all vibe.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/checkout">
              <Button size="lg" variant="primary">
                Shop Now
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Explore Flavors
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "backOut" }}
          className="relative aspect-square flex items-center justify-center"
        >
          {/* Floating Element behind image */}
          <div className="absolute w-[80%] h-[80%] bg-accent rounded-[40px] rotate-12 -z-10" />
          
          <div className="relative w-full h-full transform hover:scale-110 transition-transform duration-500 cursor-pointer">
             <Image
              src="/images/hero-drink.png"
              alt="Sirik Beverage Hero"
              fill
              className="object-contain drop-shadow-2xl animate-float"
              priority
            />
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs font-bold uppercase tracking-widest mb-2">Scroll</span>
        <div className="w-px h-12 bg-black/20" />
      </motion.div>
    </section>
  );
}
