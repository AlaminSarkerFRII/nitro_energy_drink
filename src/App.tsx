import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";

export default function App() {
  return (
    <main id="home" className="app">
      
      {/* navbar */}
      <Navbar />

      {/* hero section */}
      <Hero />

    </main>
  );
}