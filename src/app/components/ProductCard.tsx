"use client";

import { useDispatch } from "react-redux";
import { addToCart } from "@/app/features/cart/cartSlice";
import Link from "next/link";

export default function ProductCard({ product }: { product: any }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (

  
  
    <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 border border-gray-100 max-w-xs">
      
      <div className="relative w-full h-48 overflow-hidden rounded-xl mb-3">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover transform hover:scale-110 transition duration-500"
        />
        
       
      </div>

      
      <h2 className="text-lg font-bold text-gray-800 line-clamp-1">{product.title}</h2>
      <p className="text-pink-600 font-extrabold text-lg mb-3">₹{product.price}</p>

      
      <div className="flex justify-center mt-5">
  <Link
    href={`/products/${product.id}`}
    className="bg-gray-900 text-white px-7 py-2 rounded-lg text-sm hover:bg-white hover:text-gray-900 transition font-medium text-center"
  >
    View
  </Link>
</div>

       
       
      </div>
   
    
  );
}
