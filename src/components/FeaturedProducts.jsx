import products from "../data/products";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  return (
    <section id="collection" className="py-28">
      <div className="container-custom">
        <div className="mb-16 flex items-end justify-between">
          <div>
            <p className="uppercase text-zinc-500 tracking-[0.3em] text-xs">
              Featured Collection
            </p>

            <h2 className="text-4xl md:text-6xl font-black mt-4">NEW DROP</h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
