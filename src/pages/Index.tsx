import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { MobileReservationCTA } from "@/components/layout/MobileReservationCTA";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { LocationsSection } from "@/components/sections/LocationsSection";
import { MenuSection } from "@/components/sections/MenuSection";
import { ReservationCTA } from "@/components/sections/ReservationCTA";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <LocationsSection />
      <MenuSection />
      <ReservationCTA />
      <Footer />
      <MobileReservationCTA />
    </main>
  );
};

export default Index;
