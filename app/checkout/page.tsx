"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { MessageCircle, MapPin, Phone, User, Hash, ExternalLink } from "lucide-react";

export default function CheckoutPage() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    location: "",
    mapLink: "",
    pinCode: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppOrder = () => {
    setIsSubmitting(true);
    
    const message = `*NEW ORDER - SIRIK BEVERAGES*%0A
---------------------------%0A
*Name:* ${formData.name}%0A
*Mobile:* ${formData.mobile}%0A
*Location:* ${formData.location}%0A
*Pin Code:* ${formData.pinCode}%0A
*Map Link:* ${formData.mapLink}%0A
---------------------------%0A
*Order via:* https://sirik-beverages.vercel.app%0A
Please confirm my order!`;

    const whatsappUrl = `https://wa.me/919492456488?text=${message}`;
    
    window.open(whatsappUrl, "_blank");
    setIsSubmitting(false);
  };

  return (
    <main className="min-h-screen bg-primary-bg">
      <Navbar />
      
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[40px] p-8 md:p-12 shadow-soft relative overflow-hidden"
          >
            {/* Anti-design accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 -mr-16 -mt-16 rounded-full" />
            
            <h1 className="text-5xl font-black text-brand-text mb-8 tracking-tighter">
              SECURE YOUR <br />
              <span className="text-accent italic">STASH.</span>
            </h1>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-black uppercase tracking-widest text-brand-text/50 flex items-center gap-2">
                    <User size={14} /> Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Rebel"
                    className="w-full p-4 rounded-xl border-2 border-black/5 focus:border-accent outline-none font-bold transition-colors"
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black uppercase tracking-widest text-brand-text/50 flex items-center gap-2">
                    <Phone size={14} /> Mobile Number
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full p-4 rounded-xl border-2 border-black/5 focus:border-accent outline-none font-bold transition-colors"
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-black uppercase tracking-widest text-brand-text/50 flex items-center gap-2">
                  <MapPin size={14} /> Delivery Location
                </label>
                <textarea
                  name="location"
                  placeholder="Street name, Building, Apartment No."
                  rows={3}
                  className="w-full p-4 rounded-xl border-2 border-black/5 focus:border-accent outline-none font-bold transition-colors resize-none"
                  onChange={handleChange}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-black uppercase tracking-widest text-brand-text/50 flex items-center gap-2">
                    <ExternalLink size={14} /> Google Maps Link
                  </label>
                  <input
                    type="url"
                    name="mapLink"
                    placeholder="https://goo.gl/maps/..."
                    className="w-full p-4 rounded-xl border-2 border-black/5 focus:border-accent outline-none font-bold transition-colors"
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black uppercase tracking-widest text-brand-text/50 flex items-center gap-2">
                    <Hash size={14} /> Pin Code
                  </label>
                  <input
                    type="text"
                    name="pinCode"
                    placeholder="XXXXXX"
                    className="w-full p-4 rounded-xl border-2 border-black/5 focus:border-accent outline-none font-bold transition-colors"
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="pt-8">
                <Button
                  onClick={handleWhatsAppOrder}
                  className="w-full py-6 flex items-center justify-center gap-4 bg-[#25D366] hover:bg-[#128C7E] text-white"
                  size="lg"
                  disabled={isSubmitting}
                >
                  <MessageCircle size={24} fill="currentColor" />
                  BOOK VIA WHATSAPP
                </Button>
                <p className="text-center text-sm font-bold text-brand-text/40 mt-4 uppercase tracking-widest">
                  No payment needed now. Pay on delivery.
                </p>
                <p className="text-center text-[10px] font-bold text-brand-text/20 mt-2 uppercase tracking-[0.2em]">
                  Connecting to +91 94924 56488
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
