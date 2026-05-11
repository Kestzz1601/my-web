export default function ProductCard({ product }) {
  return (
    <div className="group cursor-pointer">
      <div className="overflow-hidden bg-zinc-900">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-[650px] object-cover group-hover:scale-105 transition duration-700"
        />
      </div>

      <div className="mt-6">
        <h3 className="text-3xl">{product.name}</h3>

        <p className="text-zinc-500 mt-3 text-lg">{product.price}</p>

        <button className="mt-6 border border-zinc-700 px-6 py-3 uppercase text-xs tracking-[0.3em] hover:border-white transition">
          Order Now
        </button>
      </div>
    </div>
  );
}
