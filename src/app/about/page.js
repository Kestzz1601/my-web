import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <main className="bg-black text-white min-h-screen overflow-hidden">
      <Navbar />

      {/* HERO */}
      <section className="min-h-screen flex items-center border-b border-zinc-900">
        <div className="container-custom pt-28 md:pt-32">
          <div className="max-w-6xl">
            <p className="uppercase tracking-[0.8em] text-zinc-500 text-[10px] md:text-xs">
              Est. Modern Streetwear Identity
            </p>

            <h1 className="font-heading text-[3rem] md:text-[6.5rem] lg:text-[9.5rem] leading-[0.85] mt-12">
              BUILT
              <br />
              FOR
              <br />
              CULTURE
            </h1>

            <div className="mt-16 max-w-2xl border-l border-zinc-800 pl-8">
              <p className="text-zinc-400 leading-8 text-sm md:text-base">
                KRNL is not clothing. It is a constructed identity — minimal,
                intentional, and built for modern culture where design becomes
                language and silence becomes expression.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="py-36 border-b border-zinc-900">
        <div className="container-custom">
          <div className="max-w-4xl">
            <p className="uppercase tracking-[0.7em] text-zinc-500 text-xs">
              Manifesto
            </p>

            <h2 className="text-3xl md:text-5xl lg:text-6xl leading-snug mt-12 text-zinc-200">
              We design silence into form. We remove noise, keep intention, and
              construct identity through reduction.
            </h2>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-36">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-16">
            {/* ITEM */}
            <div className="border-l border-zinc-800 pl-8">
              <p className="text-zinc-500 uppercase tracking-[0.7em] text-[10px]">
                Identity
              </p>
              <h3 className="text-2xl mt-8">Minimal Expression</h3>
              <p className="text-zinc-500 mt-6 text-sm leading-7">
                Every piece is stripped to its essential identity.
              </p>
            </div>

            <div className="border-l border-zinc-800 pl-8">
              <p className="text-zinc-500 uppercase tracking-[0.7em] text-[10px]">
                Material
              </p>
              <h3 className="text-2xl mt-8">Refined Construction</h3>
              <p className="text-zinc-500 mt-6 text-sm leading-7">
                Fabric and silhouette treated as architectural form.
              </p>
            </div>

            <div className="border-l border-zinc-800 pl-8">
              <p className="text-zinc-500 uppercase tracking-[0.7em] text-[10px]">
                Direction
              </p>
              <h3 className="text-2xl mt-8">Future Aesthetic</h3>
              <p className="text-zinc-500 mt-6 text-sm leading-7">
                Designed for culture that does not exist yet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="py-44 border-t border-zinc-900">
        <div className="container-custom text-center">
          <p className="uppercase tracking-[0.9em] text-zinc-600 text-[10px]">
            KRNL / 2025
          </p>

          <h2 className="text-3xl md:text-6xl lg:text-7xl mt-12 leading-tight text-zinc-100">
            Clothing is not fashion.
            <br />
            It is identity in motion.
          </h2>

          <p className="text-zinc-500 mt-10 max-w-xl mx-auto text-sm leading-7">
            A continuous exploration of form, silence, and modern culture.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
