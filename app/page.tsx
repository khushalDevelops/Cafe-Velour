import Image from "next/image";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeStrip from "@/components/MarqueeStrip";
import Story from "@/components/Story";
import Footer from "@/components/Footer";
import Menu from "@/components/Menu";
import Experience from "@/components/Experience";

export default function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <MarqueeStrip />
      <Story />
      <Menu />
      <Experience />
      <Footer />
    </div>
  );
}
