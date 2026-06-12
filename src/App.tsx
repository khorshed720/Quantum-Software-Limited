/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import InteractiveSuite from './components/InteractiveSuite';
import PrivacyPolicy from './components/PrivacyPolicy';
import Contact from './components/Contact';
import StandalonePrivacyPage from './components/StandalonePrivacyPage';

export default function App() {
  const [view, setView] = useState<'main' | 'privacy'>('main');

  // Monitor URL hash routing for direct deep link requests & standalone simulated pages
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#/privacy' || window.location.hash === '#privacy') {
        setView('privacy');
        window.scrollTo(0, 0);
      } else {
        setView('main');
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    if (sectionId === 'privacy') {
      setView('privacy');
      window.location.hash = '#/privacy';
      window.scrollTo(0, 0);
      return;
    }
    setView('main');
    window.location.hash = '';
    
    // Smooth delay allows mounting if user was in a different view
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
  };

  if (view === 'privacy') {
    return <StandalonePrivacyPage onClose={() => { setView('main'); window.location.hash = ''; }} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 antialiased selection:bg-indigo-500 selection:text-white">
      {/* 1. Hero Module Section */}
      <Hero onScrollToSection={handleScrollToSection} />

      {/* 2. Key Features Grid Section */}
      <Features onScrollToSection={handleScrollToSection} />

      {/* 3. Live Interactive Playgrounds / Sandbox Section */}
      <InteractiveSuite />

      {/* 4. Privacy Policy Page Redirect Widget */}
      <PrivacyPolicy onOpenPage={() => { setView('privacy'); window.location.hash = '#/privacy'; window.scrollTo(0, 0); }} />

      {/* 5. Developer Bios & Contact Footer */}
      <Contact onScrollToSection={handleScrollToSection} onOpenPrivacy={() => { setView('privacy'); window.location.hash = '#/privacy'; window.scrollTo(0, 0); }} />
    </div>
  );
}


