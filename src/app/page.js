import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <main className="bg-black text-white min-h-screen overflow-hidden">
      <Navbar />

      <HeroSection />

      <Footer />
    </main>
  );
}
