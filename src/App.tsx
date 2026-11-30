import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Education from '@/components/Education';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import SAIContributions from '@/components/SAIContributions';
import Achievements from '@/components/Achievements';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ui/ScrollProgress';
import HackerBackground from '@/components/ui/HackerBackground';
import BootSequence from '@/components/ui/BootSequence';
import CustomCursor from '@/components/ui/CustomCursor';
import { EffectsProvider } from '@/context/EffectsContext';

export default function App() {
  return (
    <EffectsProvider>
      <div className="font-sans text-[#F2F0EB] bg-[#080808] min-h-screen selection:bg-[#FF453A] selection:text-white overflow-x-hidden relative">
        <CustomCursor />
        <BootSequence />

        {/* Top Scroll Indicator in Vivid Red */}
        <ScrollProgress />

        {/* Background Hacker Canvas, Floating Windows & Atmospheric Grid */}
        <HackerBackground />

        {/* Global Sticky Navigation Header with FX Toggle */}
        <Navbar />

        {/* Main Editorial Sections */}
        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <SAIContributions />
          <Achievements />
          <Contact />
        </main>

        {/* Minimalist Editorial Footer */}
        <Footer />
      </div>
    </EffectsProvider>
  );
}
