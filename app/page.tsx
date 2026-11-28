import HeroSection from "@/components/HeroSection";
import ServiceSection from "@/components/ServiceSection";
import ServicesMenu from "@/components/ServicesMenu";
import PromoKesehatan from "@/components/PromoKesehatan";
import MadingSection from "@/components/MadingSection";
import { PageTracker } from "@/components/PageTracker";
import FlottingButton from "@/components/FlottingButton";
import Insurance from "@/components/Insurance";

export default async function Home() {
  return (
    <div className="w-full min-h-screen bg-white">
      <PageTracker pagePath="/" />
      <main>
        <HeroSection />
        <ServicesMenu />
        <PromoKesehatan />
        <Insurance/>
        <ServiceSection />
        <MadingSection />
        <FlottingButton />
      </main>
    </div>
  );
}
