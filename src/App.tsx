import { useState } from 'react';
import {
  DESTINATIONS,
  type DestinationId,
  type TransportMode,
} from './data/destinations';
import Header from './components/Header';
import Hero from './components/Hero';
import CustomTripBuilder from './components/CustomTripBuilder';
import DestinationsSection from './components/DestinationsSection';
import StateDetailPage from './components/StateDetailPage';
import TamilNaduPage from './TamilNaduPage';
import KeralaPage from './KeralaPage';
import KarnatakaPage from './KarnatakaPage';
import GoaPage from './GoaPage';
import TransportSection from './components/TransportSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import DestinationDetailModal from './components/DestinationDetailModal';
import FloatingActions from './components/FloatingActions';
import type { SelectedSpot } from './data/spotDetails';

export default function App() {
  const [selectedState, setSelectedState] = useState<DestinationId | null>(null);
  const [selectedSpot, setSelectedSpot] = useState<SelectedSpot | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryDestination, setEnquiryDestination] = useState<string>('Kerala');
  const [enquiryTransport, setEnquiryTransport] =
    useState<TransportMode['mode']>('Tourist Bus');

  const activeDestination = selectedState
    ? DESTINATIONS.find((d) => d.state === selectedState) ?? null
    : null;

  const openEnquiry = (
    dest?: string,
    transport?: TransportMode['mode'],
  ) => {
    setEnquiryDestination(dest || selectedState || 'Kerala');
    setEnquiryTransport(transport || 'Tourist Bus');
    setEnquiryOpen(true);
  };

  const handleSelectState = (state: DestinationId) => {
    setSelectedState(state);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = (sectionHref?: string) => {
    if (selectedState) {
      setSelectedState(null);
      if (sectionHref) {
        window.setTimeout(() => {
          if (sectionHref === '#home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          document
            .querySelector(sectionHref)
            ?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (!sectionHref || sectionHref === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.querySelector(sectionHref)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#161616] text-[#f5f0e7]">
      <Header
        onNavigateHome={handleNavigateHome}
        onOpenEnquiry={() => openEnquiry()}
      />

      <main>
        {selectedState === 'Tamil Nadu' ? (
          <TamilNaduPage
            onBack={() => handleNavigateHome('#destinations')}
            onSelectSpot={setSelectedSpot}
          />
        ) : selectedState === 'Kerala' ? (
          <KeralaPage
            onBack={() => handleNavigateHome('#destinations')}
            onSelectSpot={setSelectedSpot}
          />
        ) : selectedState === 'Karnataka' ? (
          <KarnatakaPage
            onBack={() => handleNavigateHome('#destinations')}
            onSelectSpot={setSelectedSpot}
          />
        ) : selectedState === 'Goa' ? (
          <GoaPage
            onBack={() => handleNavigateHome('#destinations')}
            onSelectSpot={setSelectedSpot}
          />
        ) : activeDestination ? (
          <StateDetailPage
            destination={activeDestination}
            onBack={() => handleNavigateHome('#destinations')}
            onSelectState={handleSelectState}
            onEnquire={(label) => openEnquiry(label)}
          />
        ) : (
          <>
            <Hero
              onExplore={() =>
                document
                  .querySelector('#destinations')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              onViewTransport={() =>
                document
                  .querySelector('#transport')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              onOpenEnquiry={() => openEnquiry()}
            />
            <CustomTripBuilder />
            <DestinationsSection onSelectState={handleSelectState} />
            <TransportSection
              onSelectTransport={(mode) => openEnquiry(undefined, mode)}
            />
            <CTASection onOpenEnquiry={() => openEnquiry()} />
          </>
        )}
      </main>

      <Footer
        onNavigateHome={handleNavigateHome}
        onSelectState={handleSelectState}
        onOpenEnquiry={() => openEnquiry()}
      />

      <FloatingActions currentDestination={selectedState ?? undefined} />

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        defaultDestination={enquiryDestination}
        defaultTransport={enquiryTransport}
      />

      <DestinationDetailModal
        spot={selectedSpot}
        onClose={() => setSelectedSpot(null)}
      />
    </div>
  );
}
