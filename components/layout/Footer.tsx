import Link from "next/link";
import { Camera, X, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="max-w-sm">
          <div className="text-4xl font-black text-accent mb-6">SIRIK!</div>
          <p className="text-white/50 font-bold mb-8">
            The premium beverage brand for the bold, the rebellious, and the health-conscious. 
            Join the revolution.
          </p>
          <div className="flex space-x-6">
            <Link href="#" className="hover:text-accent transition-colors"><Camera /></Link>
            <Link href="#" className="hover:text-accent transition-colors"><X /></Link>
            <Link href="#" className="hover:text-accent transition-colors"><Globe /></Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-20">
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-6 text-accent">Links</h4>
            <ul className="space-y-4 font-bold text-lg">
              <li><Link href="#shop" className="hover:text-accent">Shop</Link></li>
              <li><Link href="#benefits" className="hover:text-accent">Benefits</Link></li>
              <li><Link href="#reviews" className="hover:text-accent">Reviews</Link></li>
              <li><Link href="#" className="hover:text-accent">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-6 text-accent">Legal</h4>
            <ul className="space-y-4 font-bold text-lg">
              <li><Link href="#" className="hover:text-accent">Privacy</Link></li>
              <li><Link href="#" className="hover:text-accent">Terms</Link></li>
              <li><Link href="#" className="hover:text-accent">Refunds</Link></li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/10 flex justify-between items-center text-sm font-bold text-white/30 uppercase tracking-widest">
        <span>© 2024 Sirik Beverages</span>
        <span>Made with ❤️ in India</span>
      </div>
    </footer>
  );
}
