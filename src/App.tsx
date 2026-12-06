import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CorporateFooter } from './components/CorporateFooter';
import { EndorsementsSection } from './components/EndorsementsSection';
import { ExecutiveHeader } from './components/ExecutiveHeader';
import { HeritageSection } from './components/HeritageSection';
import { HeroSection } from './components/HeroSection';
import { ProtocolSection } from './components/ProtocolSection';
import { ServicesSection } from './components/ServicesSection';
import { TopUtilityBar } from './components/TopUtilityBar';
import { TrackRecordSection } from './components/TrackRecordSection';
import type { ServiceOption } from './utils/whatsapp';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceOption | undefined>(undefined);

  const handleSelectService = (service: ServiceOption) => {
    setSelectedService(service);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#334155]">
      <TopUtilityBar />
      <ExecutiveHeader />
      <main className="flex-1">
        <HeroSection />
        <HeritageSection />
        <ServicesSection onSelectService={handleSelectService} />
        <ProtocolSection />
        <TrackRecordSection />
        <EndorsementsSection />
        <ContactSection selectedServiceFromCard={selectedService} />
      </main>
      <CorporateFooter />
    </div>
  );
}
