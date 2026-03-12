import React from "react";
import Link from "next/link";
import { Instagram, Twitter, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-24 pb-12">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          {/* Brand Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold tracking-tighter">SENSE.</h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Crafting divine attire and spiritual accessories for the modern devotee. 
              Elevating your worship with luxury and grace.
            </p>
            <div className="flex space-x-6 pt-4">
              <Link href="#" className="hover:opacity-50 transition-opacity">
                <Instagram size={20} strokeWidth={1.5} />
              </Link>
              <Link href="#" className="hover:opacity-50 transition-opacity">
                <Twitter size={20} strokeWidth={1.5} />
              </Link>
              <Link href="#" className="hover:opacity-50 transition-opacity">
                <Facebook size={20} strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-gray-400">Shop</h4>
            <ul className="space-y-4">
              {["Laddu Gopal Dresses", "Jagannath Collection", "Radha Krishna Dresses", "Divine Perfumes", "Temple Accessories"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm hover:opacity-50 transition-opacity">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-gray-400">Assistance</h4>
            <ul className="space-y-4">
              {["Shipping Info", "Returns & Exchanges", "Size Guide", "Care Instructions", "Contact Us"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm hover:opacity-50 transition-opacity">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-gray-400">Newsletter</h4>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              Subscribe to receive updates on new collections and divine inspiration.
            </p>
            <form className="relative">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="w-full border-b border-black py-2 outline-none text-xs tracking-widest bg-transparent focus:border-gray-400 transition-colors"
                required
              />
              <button
                type="submit"
                className="absolute right-0 bottom-2 text-[10px] uppercase tracking-widest font-bold hover:opacity-50 transition-opacity"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-12 flex flex-col md:row items-center justify-between space-y-4 md:space-y-0 text-center md:text-left">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest">
            © {new Date().getFullYear()} SENSE GLOBAL SERVICES. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-8 text-[10px] text-gray-400 uppercase tracking-widest font-medium">
            <Link href="#" className="hover:text-black transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-black transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-black transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
