import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import Legacy from "./components/legacy/Legacy";
import Products from "./components/products/Products";
import Contact from "./components/contact";

export default function App() {
  return (
    <main id="home" className="app">
      {/* navbar */}
      <Navbar />

      {/* hero section */}
      <Hero />

      {/* legacy section */}

      <Legacy />

      {/* products section */}
      <Products />

      {/* contact section */}
      <Contact />
    </main>
  );
}
