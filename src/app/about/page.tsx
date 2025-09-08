export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-fuchsia-50 via-rose-50 to-amber-50">
     
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-10 text-center">
        <span className="inline-block px-4 py-4 rounded-full text-2s font-semibold bg-fuchsia-100 text-fuchsia-700">
          Welcome to SnapBuy
        </span>
        <h1 className="mt-4 text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-600 via-violet-600 to-indigo-600">
          Shop Bright. Live Bold.
        </h1>
        <p className="mt-3 text-gray-600 max-w-3xl mx-auto">
          SnapBuy brings you joyful shopping with curated collections across
          electronics, fashion, home & more—delivered fast, priced fair, and
          wrapped in great support.
        </p>
      </section>

     
      <section className="max-w-6xl mx-auto px-6 pb-12 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-white shadow-lg p-6 border border-fuchsia-100 hover:shadow-xl transition">
          <div className="text-3xl"></div>
          <h3 className="mt-3 font-semibold text-fuchsia-700">Quality First</h3>
          <p className="mt-1 text-sm text-gray-600">
            Handpicked products from trusted brands with transparent reviews.
          </p>
        </div>
        <div className="rounded-2xl bg-white shadow-lg p-6 border border-amber-100 hover:shadow-xl transition">
          <div className="text-3xl"></div>
          <h3 className="mt-3 font-semibold text-amber-700">Fast & Reliable</h3>
          <p className="mt-1 text-sm text-gray-600">
            Swift shipping, easy tracking, and no-stress returns.
          </p>
        </div>
        <div className="rounded-2xl bg-white shadow-lg p-6 border border-indigo-100 hover:shadow-xl transition">
          <div className="text-3xl"></div>
          <h3 className="mt-3 font-semibold text-indigo-700">Secure Checkout</h3>
          <p className="mt-1 text-sm text-gray-600">
            Multiple payment options with enterprise-grade security.
          </p>
        </div>
      </section>

     
      <section className="max-w-5xl mx-auto px-6 pb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Journey</h2>
        <div className="relative pl-6">
          <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-fuchsia-300 via-rose-300 to-amber-300" />
          <div className="mb-6">
            <div className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-fuchsia-500" />
              <div>
                <h3 className="font-semibold text-gray-800">2022 — The Spark</h3>
                <p className="text-gray-600 text-sm">
                  E-shope launched with a handful of passionate curators.
                </p>
              </div>
            </div>
          </div>
          <div className="mb-6">
            <div className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-rose-500" />
              <div>
                <h3 className="font-semibold text-gray-800">
                  2023 — Nationwide Delivery
                </h3>
                <p className="text-gray-600 text-sm">
                  Expanded logistics with 24–72 hour delivery in major cities.
                </p>
              </div>
            </div>
          </div>
          <div>
            <div className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-amber-500" />
              <div>
                <h3 className="font-semibold text-gray-800">
                  2024+ — Customer-Obsessed
                </h3>
                <p className="text-gray-600 text-sm">
                  More categories, smarter recommendations, and greener packaging.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

     
      <section className="max-w-6xl mx-auto px-6 pb-20 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-lg border border-violet-100">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl font-extrabold text-fuchsia-600">10k+</div>
              <div className="text-xs text-gray-500">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-rose-600">800+</div>
              <div className="text-xs text-gray-500">Curated Products</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-amber-600">4.8★</div>
              <div className="text-xs text-gray-500">Avg. Rating</div>
            </div>
          </div>
        </div>
        <a
          href="/contact"
          className="rounded-2xl bg-gradient-to-r from-fuchsia-600 via-rose-600 to-amber-500 text-white font-semibold px-8 py-6 text-center shadow-lg hover:shadow-xl transition"
        >
          Contact SnapBuy → We’re here to help
        </a>
      </section>
    </div>
  );
}
