"use client";

import { useDispatch } from "react-redux";
import { addToCart } from "@/app/features/cart/cartSlice";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function ProductDetailClient({ product }: { product: any }) {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    router.push("/cart");
  };

  
  const src =
    typeof product.thumbnail === "string" && product.thumbnail.length > 0
      ? product.thumbnail
      : "/placeholder.png";

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl overflow-hidden mt-10 p-6 md:p-10">
      <div className="flex flex-col md:flex-row gap-10">
        <div className="w-full md:w-1/2">
          <Image
            src={src}
            alt={product.title || "Product image"}
            width={600} 
            height={384} 
            className="w-full h-96 object-cover rounded-lg hover:scale-105 transition-transform duration-300"
            unoptimized
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <h1 className="text-4xl font-extrabold text-gray-900">{product.title}</h1>

          <p className="text-sm text-blue-600 font-semibold mt-2 uppercase tracking-wide">
            {product.category}
          </p>

          {product.rating && (
            <p className="text-yellow-500 mt-2">
              ⭐ {product.rating} / 5
            </p>
          )}

          <p className="text-gray-700 mt-4 leading-relaxed">{product.description}</p>

          <p className="text-3xl font-bold text-green-600 mt-6">${product.price}</p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleAddToCart}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-all duration-300 w-full sm:w-auto"
            >
              🛒 Add to Cart
            </button>
            <button
              onClick={() => router.push("/products")}
              className="border border-gray-300 text-gray-700 hover:bg-gray-100 px-6 py-3 rounded-lg transition-all duration-300 w-full sm:w-auto"
            >
              ← Back to Products
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
