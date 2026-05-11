export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1800&auto=format&fit=crop"
        alt="fashion"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />

      <div className="absolute inset-0 bg-black/60"></div>

      <div className="container-custom relative z-20 pt-24">
        <div className="max-w-5xl">
          <p className="uppercase tracking-[0.5em] text-zinc-500 text-xs md:text-sm">
            MODERN STREETWEAR SYSTEM
          </p>

          <h1 className="font-heading text-[5rem] md:text-[10rem] lg:text-[13rem] leading-[0.9] mt-8">
            KRNL
          </h1>

          <p className="max-w-2xl mt-10 text-zinc-300 leading-9 text-base md:text-lg">
            Contemporary luxury streetwear inspired by brutalist fashion and
            oversized silhouettes.
          </p>

          <div className="flex flex-wrap gap-5 mt-14">
            <button className="border border-white px-10 py-4 uppercase tracking-[0.3em] text-sm hover:bg-white hover:text-black transition duration-300">
              Shop Now
            </button>

            <button className="border border-zinc-700 px-10 py-4 uppercase tracking-[0.3em] text-sm hover:border-white transition duration-300">
              Lookbook
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
