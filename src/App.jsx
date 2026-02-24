import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { CollabPopup } from './components/CollabPopup';
import { Hero } from './components/Hero';
import { Reality } from './components/Reality';
import { Shift } from './components/Shift';
import { Problem } from './components/Problem';
import { Question } from './components/Question';
import { Approach } from './components/Approach';
import { Solution } from './components/Solution';
import { Toggle } from './components/Toggle';
import { Unlocks } from './components/Unlocks';
import { Benefits } from './components/Benefits';
import { Traction } from './components/Traction';
import { DataLayer } from './components/DataLayer';
import { SmartTags } from './components/SmartTags';
import { AutoDemand } from './components/AutoDemand';
import { Clustering } from './components/Clustering';
import { Automation } from './components/Automation';
import { AILayer } from './components/AILayer';
import { FullStack } from './components/FullStack';
import { Revenue } from './components/Revenue';
import { Moat } from './components/Moat';
import { Scalability } from './components/Scalability';
import { Global } from './components/Global';
import { Vision } from './components/Vision';

function App() {
  useEffect(() => {
    // Track daily visitor
    const today = new Date().toISOString().slice(0, 10);
    const visitors = JSON.parse(localStorage.getItem('pixelspot_visitors') || '{}');
    visitors[today] = (visitors[today] || 0) + 1;
    localStorage.setItem('pixelspot_visitors', JSON.stringify(visitors));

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
    <main className="bg-black text-white selection:bg-electric-blue selection:text-white min-h-screen">
      <CollabPopup />
      {/* Phase 1: Context & Shift */}
      <Hero />          {/* Slide 01 */}
      <Reality />       {/* Slide 02 */}
      <Shift />         {/* Slide 03 */}
      <Problem />       {/* Slide 04 */}
      <Question />      {/* Slide 05 */}
      {/* Phase 2: Connection & Control */}
      <Approach />      {/* Slide 06 */}
      <Solution />      {/* Slide 07 */}
      <Toggle />        {/* Slide 08 */}
      <Unlocks />       {/* Slide 09 */}
      <Benefits />      {/* Slide 10 */}
      {/* Phase 3: Data & Traction */}
      <Traction />      {/* Slide 11 */}
      <DataLayer />     {/* Slide 12 */}
      <SmartTags />     {/* Slide 13 */}
      <AutoDemand />    {/* Slide 14 */}
      <Clustering />    {/* Slide 15 */}
      {/* Phase 4: Automation & AI */}
      <Automation />    {/* Slide 16 */}
      <AILayer />       {/* Slide 17 */}
      <FullStack />     {/* Slide 18 */}
      {/* Phase 5: Business & Moat */}
      <Revenue />       {/* Slide 19 */}
      <Moat />          {/* Slide 20 */}
      <Scalability />   {/* Slide 21 */}
      {/* Phase 6: Global Vision */}
      <Global />        {/* Slide 22 */}
      <Vision />        {/* Slide 23 */}
    </main>
  );
}

export default App;
