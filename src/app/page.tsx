


import Link from "next/link";

export default function Home() {

  return (
    
     

      
 <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-pink-100 via-yellow-100 to-green-100 text-gray-900 text-center px-4">
       <h1 className="text-5xl md:text-6xl font-extrabold mb-6 py-6 drop-shadow-lg">
           Welcome to SnapBuy
       </h1>
             <p className="text-gray-700 text-lg md:text-xl mb-8 max-w-xl">
              Discover Everything You <span className="text-indigo-700">Love</span> in One Place
           </p>
         <Link href="/products">
           <button className="bg-pink-500 text-white px-13 py-4 rounded-xl shadow-lg hover:bg-pink-600 transform hover:scale-105 transition font-semibold">
      Start Shopping
    </button>
  </Link>

      <section className="py-12  text-center">
        <h2 className="text-3xl font-bold mb-8"> Anti Gold Essentials</h2>
        <div className="flex flex-wrap justify-center gap-8">
          <div className="bg-gray-100 p-6 rounded-lg shadow hover:scale-105 transition w-64">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKDSjPfPaIM1Ch5tvWlvdwLGE8R0jMFbT1Kw&s"
              alt="Gold Necklace"
              className="w-full h-40 object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg font-semibold">Aurora Chains</h3>
            <p className="text-pink-600 font-bold">₹25,000</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg shadow hover:scale-105 transition w-64">
            <img
              src=" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTif_Wl90y-GJXSIFazZfqKsLoKrnFSr9R3JNu4CDDLknew1Aw8JVLbmmmrD5CMvJ4mac&usqp=CAU"
              alt="Diamond Bracelet"
              className="w-full h-40 object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg font-semibold">Golden Mirage</h3>
            <p className="text-pink-600 font-bold">₹18,500</p>
          </div>

           <div className="bg-gray-100 p-6 rounded-lg shadow hover:scale-105 transition w-64">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2IBtH2hpDE2IspwZ4NKarJ4S1RdokOglUpw&s"
              alt="Diamond Bracelet"
              className="w-full h-40 object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg font-semibold">Celeste Choker</h3>
            <p className="text-pink-600 font-bold">₹18,500</p>
          </div>
        </div> 
</section>
     

     
      <section className="py-12 bg-gradient-to-r from-yellow-100 to-pink-100 text-center">
        <h2 className="text-3xl font-bold mb-6">Special Offers 🎉</h2>
        <div className="flex flex-wrap justify-center gap-8">
          <div className="bg-white shadow p-6 rounded-lg w-64 hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">Electronics Sale</h3>
            <p className="text-gray-700">Up to 40% OFF on gadgets</p>
            <Link href="/products?category=electronics">
              <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
                Shop Now
              </button>
            </Link>
          </div>
          <div className="bg-white shadow p-6 rounded-lg w-64 hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">Fashion Deals</h3>
            <p className="text-gray-700">Starting at ₹499</p>
            <Link href="/products?category=men's clothing">
              <button className="mt-4 bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600">
                Shop Now
              </button>
            </Link>
          </div>
        </div>
      </section>

      
      <section className="py-12 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-8">Why Choose Us? </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="p-6 bg-white rounded-lg shadow hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2"> Premium Quality</h3>
            <p className="text-gray-600">
              Top-rated products from trusted brands.
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">🚚 Free Shipping</h3>
            <p className="text-gray-600">
              On all orders above ₹999. Fast and secure delivery.
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">🔒 Secure Payments</h3>
            <p className="text-gray-600">
              Safe transactions with multiple payment options.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
