import HeroSection from "../components/landingComponent/HeroSection";
import WhyChooseUs from "../components/landingComponent/WhyChooseUs";


export default function Home() {
  return (
    <main className="min-h-screen bg-[#f9f9f6]">
      <HeroSection />
      <WhyChooseUs />
    </main>
  );
}