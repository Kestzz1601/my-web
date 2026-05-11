import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="bg-black text-white min-h-screen overflow-hidden">
      <Navbar />

      {/* HERO */}
      <section className="min-h-[85vh] flex items-center border-b border-zinc-900">
        <div className="container-custom pt-28 md:pt-32">
          <div className="max-w-6xl">
            <p className="uppercase tracking-[0.7em] text-zinc-500 text-[10px] md:text-xs">
              Contact / KRNL Studio
            </p>

            <h1 className="font-heading text-[3.5rem] md:text-[7rem] lg:text-[10rem] leading-[0.88] mt-10">
              GET
              <br />
              IN TOUCH
            </h1>

            <div className="mt-14 max-w-2xl border-l border-zinc-800 pl-6">
              <p className="text-zinc-400 leading-8 text-base md:text-lg">
                Collaboration, partnerships, and creative inquiries. We build
                modern identity through design, culture, and minimal aesthetics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="py-32">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-10">
            {/* CARD */}
            <a
              href="https://instagram.com"
              target="_blank"
              className="group relative p-10 border border-white/10 bg-white/[0.02] backdrop-blur-xl hover:border-white/30 transition duration-500"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-white/[0.02] transition"></div>

              <div className="relative z-10">
                <p className="uppercase tracking-[0.5em] text-zinc-500 text-[10px]">
                  Instagram
                </p>

                <h2 className="text-3xl mt-8 font-light">@krnl</h2>

                <div className="w-12 h-[1px] bg-zinc-700 mt-8"></div>

                <p className="text-zinc-500 mt-8 text-sm leading-7">
                  Visual identity, drops, and campaign updates.
                </p>
              </div>
            </a>

            {/* CARD */}
            <a
              href="mailto:contact@krnl.com"
              className="group relative p-10 border border-white/10 bg-white/[0.02] backdrop-blur-xl hover:border-white/30 transition duration-500"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-white/[0.02] transition"></div>

              <div className="relative z-10">
                <p className="uppercase tracking-[0.5em] text-zinc-500 text-[10px]">
                  Email
                </p>

                <h2 className="text-2xl mt-8 break-all font-light">
                  contact@krnl.com
                </h2>

                <div className="w-12 h-[1px] bg-zinc-700 mt-8"></div>

                <p className="text-zinc-500 mt-8 text-sm leading-7">
                  Business inquiries & collaborations.
                </p>
              </div>
            </a>

            {/* CARD */}
            <a
              href="https://wa.me/628123456789"
              target="_blank"
              className="group relative p-10 border border-white/10 bg-white/[0.02] backdrop-blur-xl hover:border-white/30 transition duration-500"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-white/[0.02] transition"></div>

              <div className="relative z-10">
                <p className="uppercase tracking-[0.5em] text-zinc-500 text-[10px]">
                  WhatsApp
                </p>

                <h2 className="text-2xl mt-8 font-light">+62 812 3456 789</h2>

                <div className="w-12 h-[1px] bg-zinc-700 mt-8"></div>

                <p className="text-zinc-500 mt-8 text-sm leading-7">
                  Fast response for orders & support.
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
