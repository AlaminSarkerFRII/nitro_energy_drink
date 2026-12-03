import { useState } from 'react'
import reactLogo from './assets/nitro-logo.svg'
import './App.css'


import Navbar from './components/navbar/Navbar';

function App() {
  return (
    <main id="home" className="app">
      <Navbar />

      {/* Hero section will be developed next */}
      <section className="hero">
        <h1>NITRO</h1>
      </section>
    </main>
  );
}

export default App;
