"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ShoppingCart, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4",
        isScrolled ? "bg-white/80 backdrop-blur-md shadow-md py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="group">
          <motion.div
            initial={{ rotate: -5 }}
            whileHover={{ rotate: 5, scale: 1.1 }}
            className="text-3xl font-black text-accent tracking-tighter"
          >
            SIRIK<span className="text-secondary italic">!</span>
          </motion.div>
        </Link>

        <nav className="hidden md:flex items-center space-x-12">
          {["Shop", "Our Story", "Benefits", "Reviews"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="font-bold text-brand-text hover:text-accent transition-colors"
            >
              {item}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-6">
          <Link href="/checkout" className="relative p-2 hover:bg-black/5 rounded-full transition-colors">
            <ShoppingCart className="text-brand-text" size={24} />
            <span className="absolute top-0 right-0 w-4 h-4 bg-accent text-white text-[10px] font-black rounded-full flex items-center justify-center">
              1
            </span>
          </Link>
          
          <button 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>

          <Link
            href="/checkout"
            className="hidden md:block bg-accent text-white px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform"
          >
            Get Refreshed
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-white shadow-xl p-6 md:hidden flex flex-col space-y-4"
        >
          {["Shop", "Our Story", "Benefits", "Reviews"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-xl font-bold text-brand-text"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
        </motion.div>
      )}
    </header>
  );
}
