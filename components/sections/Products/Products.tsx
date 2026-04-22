"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { Plus } from "lucide-react";

const PRODUCTS = [
  {
    id: 1,
    name: "Mango Madness",
    benefit: "Pure Alphonso Bliss",
    color: "bg-[#FFD93D]",
    image: "/images/mango.png",
    price: "₹149",
  },
  {
    id: 2,
    name: "Berry Rebel",
    benefit: "Antioxidant Overload",
    color: "bg-[#FF6B6B]",
    image: "/images/berry.png",
    price: "₹169",
  },
  {
    id: 3,
    name: "Lime Lightning",
    benefit: "Electric Zest Boost",
    color: "bg-[#6BCB77]",
    image: "/images/lime.png",
    price: "₹129",
  },
];

export default function Products() {
  return (
    <section id="shop" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-8xl font-black text-brand-text mb-4 leading-none">
              PICK YOUR <br />
              <span className="text-secondary italic">POISON.</span>
            </h2>
            <p className="text-xl text-brand-text/60 max-w-md">
              Three legendary flavors. One mission: To make healthy taste like a riot.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="hidden md:block"
          >
            <div className="w-32 h-32 rounded-full border-2 border-dashed border-accent flex items-center justify-center animate-spin-slow">
              <span className="text-accent font-black text-center text-sm uppercase">100% Natural</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative"
            >
              <div className={`aspect-[4/5] rounded-[40px] ${product.color} p-12 flex flex-col items-center justify-between transition-all duration-500 group-hover:-translate-y-4 shadow-soft`}>
                <div className="relative w-full h-2/3 group-hover:scale-110 transition-transform duration-500">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain"
                  />
                </div>

                <div className="text-center">
                  <h3 className="text-3xl font-black text-brand-text mb-1">{product.name}</h3>
                  <p className="text-brand-text/70 font-bold">{product.benefit}</p>
                </div>
                
                <Link href="/checkout">
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute bottom-8 right-8 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg text-accent"
                  >
                    <Plus size={32} strokeWidth={3} />
                  </motion.button>
                </Link>
              </div>
              
              <div className="mt-6 flex justify-between items-center px-4">
                <span className="text-2xl font-black">{product.price}</span>
                <Link href="/checkout">
                  <button className="text-sm font-bold uppercase tracking-widest text-accent border-b-2 border-accent pb-1">
                    Quick View
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
