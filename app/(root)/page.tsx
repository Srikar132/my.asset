import AboutMe from "@/components/AboutMe";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import HomeContact from "@/components/HomeContact";
import HomeResume from "@/components/HomeResume";
import HomeStrengths from "@/components/HomeStrengths";
import MyCapabilities from "@/components/MyCapabilities";
import Projects from "@/components/Projects";


export default function Page() {
  return (
    <main className="relative w-full">
      <HeroSection />
      <Projects />
      <AboutMe />
      <HomeStrengths />
      <MyCapabilities />
      <HomeResume />
      <HomeContact />
      <Footer />
    </main>
  );
}
