import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingFormSection } from './components/BookingFormSection';
import { DifferentiatorsSection } from './components/DifferentiatorsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { PrivacyModal } from './components/PrivacyModal';
import { ServiceModal } from './components/ServiceModal';
import { ServicesSection } from './components/ServicesSection';
import { TeamSection } from './components/TeamSection';
import type { DentalService } from './data/clinicData';

export default function App() {
  const [selectedService, setSelectedService] = useState<DentalService | null>(null);
  const [preselectedService, setPreselectedService] = useState('');
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const scrollToBooking = useCallback((serviceTitle?: string) => {
    if (serviceTitle) {
      setPreselectedService(serviceTitle);
    }
    const element = document.getElementById('marcacao');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-navy-900">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-navy-900 focus:text-white focus:rounded-sm"
      >
        Saltar para o conteúdo principal
      </a>

      <Header onBookClick={() => scrollToBooking()} />

      <main id="conteudo-principal" className="flex-1">
        <HeroSection onBookClick={() => scrollToBooking()} />
        <AboutSection />
        <ServicesSection
          onSelectService={setSelectedService}
          onBookService={(title) => scrollToBooking(title)}
        />
        <DifferentiatorsSection />
        <TeamSection />
        <LocationSection />
        <BookingFormSection preselectedService={preselectedService} />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBook={(title) => scrollToBooking(title)}
      />

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
