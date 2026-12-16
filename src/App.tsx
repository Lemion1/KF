import { OrderDraftProvider } from './providers/OrderDraftProvider';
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
        <OrderDraftProvider>
          <div className="relative min-h-screen bg-ivory text-charcoal">
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          >
            <div
              className="absolute -top-28 -right-24 h-[34rem] w-[34rem] rounded-full opacity-55"
              style={{
                background:
                  'radial-gradient(circle, rgba(232, 213, 168, 0.65) 0%, rgba(232, 213, 168, 0) 70%)',
              }}
            />
            <div
              className="absolute top-[36%] -left-32 h-[38rem] w-[38rem] rounded-full opacity-45"
              style={{
                background:
                  'radial-gradient(circle, rgba(20, 54, 43, 0.14) 0%, rgba(20, 54, 43, 0) 70%)',
              }}
            />
            <div
              className="absolute bottom-[-8rem] right-[12%] h-[32rem] w-[32rem] rounded-full opacity-50"
              style={{
                background:
                  'radial-gradient(circle, rgba(232, 213, 168, 0.55) 0%, rgba(232, 213, 168, 0) 70%)',
              }}
            />
          </div>

          <a href="#main-content" className="skip-link">
            Langsung ke konten utama
          </a>

          <ScrollProgressBar />
          <NoiseOverlay />
          <Navbar />

          <main id="main-content" tabIndex={-1} className="relative z-10">
            <HeroSection />
            <MarqueeTicker />
            <ValuePropositionSection />
            <CatalogSection />
            <OrderFlowSection />
            <GallerySection />
            <WhatsAppOrderFormSection />
            <TestimonialsSection />
            <FaqSection />
            <LocationSection />
          </main>

          <SiteFooter />
          <FloatingConversionControls />
        </div>
        </OrderDraftProvider>
      </ToastProvider>
    </SmoothScrollProvider>
  );
}

export default App;
