import './index.css';
import Index from './pages/Index';
import TrustedBySection from './components/TrustedBySection';
import AboutSection from './components/AboutSection';
import FeaturedVideoSection from './components/FeaturedVideoSection';
import PhilosophySection from './components/PhilosophySection';
import ServicesSection from './components/ServicesSection';
import StatsSection from './components/StatsSection';
import AffiliationsSection from './components/AffiliationsSection';
import InitiativesSection from './components/InitiativesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black">
      <Index />
      <TrustedBySection />
      <AboutSection />
      <FeaturedVideoSection />
      <PhilosophySection />
      <ServicesSection />
      <StatsSection />
      <AffiliationsSection />
      <InitiativesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
