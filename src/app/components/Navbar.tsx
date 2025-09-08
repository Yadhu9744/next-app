
 "use client";
import Link from "next/link";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        
       
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-wide hover:text-indigo-400 transition"
        >
          SnapBuy
        </Link>

       
        <div className="hidden md:flex space-x-8 text-lg font-medium">
          <Link href="/" className="hover:text-indigo-400 transition">
            Home
          </Link>
          <Link href="/products" className="hover:text-indigo-400 transition">
            Products
          </Link>
          <Link href="/about" className="hover:text-indigo-400 transition">
            About Us
          </Link>
          <Link href="/contact" className="hover:text-indigo-400 transition">
            Contact Us
          </Link>
        </div>

      
        <div className="flex items-center space-x-4">
         
          <div className="hidden md:block">
            <input
              type="text"
              placeholder="Search..."
              className="bg-white text-gray-800 px-4 py-2 rounded-full focus:outline-none border border-gray-300 w-40 md:w-60"
            />
          </div>

         
          <Link
            href="/cart"
            className="relative flex items-center hover:text-indigo-400 transition"
          >
            <ShoppingCart size={28} className="text-white" />
            <span className="absolute -top-2 -right-2 bg-indigo-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              3
            </span>
          </Link>

         
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

     
      {isOpen && (
        <div className="md:hidden mt-4 space-y-4 bg-gray-800 p-4 rounded-lg">
          <Link
            href="/"
            className="block hover:text-indigo-400 transition"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/products"
            className="block hover:text-indigo-400 transition"
            onClick={() => setIsOpen(false)}
          >
            Products
          </Link>
          <Link
            href="/about"
            className="block hover:text-indigo-400 transition"
            onClick={() => setIsOpen(false)}
          >
            About Us
          </Link>
          <Link
            href="/contact"
            className="block hover:text-indigo-400 transition"
            onClick={() => setIsOpen(false)}
          >
            Contact Us
          </Link>

          
          <input
            type="text"
            placeholder="Search..."
            className="bg-white text-gray-800 px-4 py-2 rounded-full w-full focus:outline-none border border-gray-300"
          />
        </div>
      )}
    </nav>
  );
}
