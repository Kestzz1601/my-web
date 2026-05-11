import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products";

export default function ShopPage() {
  return (
    <main className="bg-black text-white min-h-screen overflow-hidden">
      <Navbar />

      {/* HERO SECTION */}
      <section className="min-h-[80vh] flex items-center border-b border-zinc-900">
        <div className="container-custom pt-28 md:pt-32">
          <div className="max-w-6xl">
            <p className="uppercase tracking-[0.7em] text-zinc-500 text-[10px] md:text-xs">
              Collection / 2025 Drop
            </p>

            <h1 className="font-heading text-[3.5rem] md:text-[7rem] lg:text-[10rem] leading-[0.88] mt-10">
              NEW
              <br />
              DROP
            </h1>

            <p className="max-w-2xl text-zinc-400 mt-10 leading-8 text-base md:text-lg">
              A curated selection of modern streetwear essentials. Minimal
              design, strong identity, and premium construction.
            </p>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="py-32">
        <div className="container-custom">
          {/* GRID */}
          <div className="grid md:grid-cols-3 gap-12">
            {products.map((product) => (
              <div
                key={product.id}
                className="group transition duration-500 hover:-translate-y-1"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </main>
  );
}
