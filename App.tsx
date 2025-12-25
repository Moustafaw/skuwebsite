
import React, { useState } from 'react';
import { LanguageProvider } from './components/LanguageContext';
import { ThemeProvider } from './components/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DestinationsGrid from './components/DestinationsGrid';
import HotelStays from './components/HotelStays';
import ArticlePage from './components/ArticlePage';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import LiveChat from './components/LiveChat';
import Footer from './components/Footer';
import SearchOverlay from './components/SearchOverlay';
import AgentDashboard from './components/AgentDashboard';
import { DESTINATIONS } from './data/mockData';
import { Destination } from './types';

const App: React.FC = () => {
  const [activeDestination, setActiveDestination] = useState<Destination | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  const handleSectionChange = (section: string) => {
    setActiveDestination(null);
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="bg-[#EBEAE4] dark:bg-sku-dark transition-colors duration-500">
          <Navbar onSearch={() => setIsSearchOpen(true)} onSectionChange={handleSectionChange} />
          
          <main>
            {window.location.pathname === '/agent' ? (
              <AgentDashboard />
            ) : !activeDestination ? (
              <>
                {activeSection === 'home' && (
                  <>
                    <Hero onExplore={() => setActiveSection('destinations')} />
                    <section id="destinations">
                      <DestinationsGrid onSelect={setActiveDestination} />
                    </section>
                    <HotelStays />
                  </>
                )}
                {activeSection === 'destinations' && (
                  <section id="destinations">
                    <DestinationsGrid onSelect={setActiveDestination} />
                  </section>
                )}
                {activeSection === 'hotels' && <HotelStays />}
                {activeSection === 'trips' && <Services />}
                {activeSection === 'about' && <About />}
                {activeSection === 'blog' && <Testimonials />}
              </>
            ) : (
              <ArticlePage
                destination={activeDestination}
                onBack={() => {
                  setActiveDestination(null);
                  setActiveSection('destinations');
                  window.scrollTo(0, 0);
                }}
              />
            )}
          </main>

          <Footer onSectionChange={handleSectionChange} />
          <LiveChat />
          {isSearchOpen && <SearchOverlay onClose={() => setIsSearchOpen(false)} onSelect={(d) => { setActiveDestination(d); setIsSearchOpen(false); }} />}
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
