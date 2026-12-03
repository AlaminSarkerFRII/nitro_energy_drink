import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import Legacy from "./components/legacy/Legacy";

export default function App() {
  return (
    <main id="home" className="app">
      {/* navbar */}
      <Navbar />

      {/* hero section */}
      <Hero />

      {/* legacy section */}

      <section
        id="about"
        className="relative w-full overflow-hidden bg-[radial-gradient(60%_50%_at_75%_60%,#141414_0%,var(--color-background)_70%)] py-10 md:py-0"
      >
        <Legacy />
      </section>
    </main>
  );
}
