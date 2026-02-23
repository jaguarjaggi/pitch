import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { Hero } from './components/Hero';
import { Reality } from './components/Reality';
import { Problem } from './components/Problem';
import { Question } from './components/Question';
import { Solution } from './components/Solution';
import { Toggle } from './components/Toggle';
import { Unlocks } from './components/Unlocks';
import { Benefits } from './components/Benefits';
import { Traction } from './components/Traction';
import { DataLayer } from './components/DataLayer';
import { Automation } from './components/Automation';
import { Global } from './components/Global';
import { Vision } from './components/Vision';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="bg-black text-white selection:bg-electric-blue selection:text-white mesh-bg min-h-screen">
      <Hero />
      <Reality />
      <Problem />
      <Question />
      <Solution />
      <Toggle />
      <Unlocks />
      <Benefits />
      <Traction />
      <DataLayer />
      <Automation />
      <Global />
      <Vision />
    </main>
  );
}

export default App;
