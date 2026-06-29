import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Resume from './components/Resume';
import Projects from './components/Projects';
import Counter from './components/Counter';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black text-gray-400 font-sans selection:bg-primary selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Resume />
        <Projects />
        <Counter />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
