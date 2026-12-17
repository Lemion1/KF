import { SmoothScrollProvider } from './providers/SmoothScrollProvider';
import { ToastProvider } from './providers/ToastProvider';
import { FloatingConversionControls } from './components/ui/FloatingConversionControls';
import { NoiseOverlay } from './components/ui/NoiseOverlay';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';
import { CatalogSection } from './components/sections/CatalogSection';
import { FaqSection } from './components/sections/FaqSection';
import { GallerySection } from './components/sections/GallerySection';
import { HeroSection } from './components/sections/HeroSection';
import {
  LocationSection,
  SiteFooter,
} from './components/sections/LocationFooterSection';
import { MarqueeTicker } from './components/sections/MarqueeTicker';
import { Navbar } from './components/sections/Navbar';
import { OrderFlowSection } from './components/sections/OrderFlowSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { ValuePropositionSection } from './components/sections/ValuePropositionSection';
import { WhatsAppOrderFormSection } from './components/sections/WhatsAppOrderFormSection';

export function App() {
  return (
    <SmoothScrollProvider>
      <ToastProvider>
        <div className="relative min-h-screen bg-ivory text-charcoal">
          <a href="#main-content" className="skip-link">
            Langsung ke konten utama
          </a>

          <ScrollProgressBar />
          <NoiseOverlay />
          <Navbar />

          <main id="main-content" tabIndex={-1} className="relative z-10">
            <HeroSection />
            <MarqueeTicker />
            <CatalogSection />
            <ValuePropositionSection />
            <GallerySection />
            <TestimonialsSection />
            <OrderFlowSection />
            <WhatsAppOrderFormSection />
            <FaqSection />
            <LocationSection />
          </main>

          <SiteFooter />
          <FloatingConversionControls />
        </div>
      </ToastProvider>
    </SmoothScrollProvider>
  );
}

export default App;
