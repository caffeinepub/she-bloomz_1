import Header from './Header';
import HeroSection from './sections/HeroSection';
import BrandMessagingSection from './sections/BrandMessagingSection';
import CollectionsPreviewSection from './sections/CollectionsPreviewSection';
import ContactSection from './sections/ContactSection';
import Footer from './Footer';
import SectionDivider from './SectionDivider';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <SectionDivider variant="gradient" />
        <BrandMessagingSection />
        <SectionDivider variant="subtle" />
        <CollectionsPreviewSection />
        <SectionDivider variant="gradient" />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
