import AddOnServicesSection from "./components/AddOnServicesSection";
import ExpertMentorSection from "./components/ExpertMentorSection";
import HeroSection from "./components/HeroSection";
import PMPFeaturesSection from "./components/PMPFeaturesSection";
import TopAnnouncementBar from "./components/TopAnnouncementBar";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center">
      <TopAnnouncementBar />
      <HeroSection />
      <PMPFeaturesSection/>
      <AddOnServicesSection/>
      <ExpertMentorSection/>
    </main>
  );
}
