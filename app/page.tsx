import Image from "next/image";
import HeroSection from "@/components/HeroSection";
import Sectors from "@/components/Sectors";
import CustomFooter from "@/components/CustomFooter";
import Services from "@/components/Services";

export default function Home() {
  return (
    <div className="">
      <HeroSection />
      <Services />
      <Sectors />
      <CustomFooter />
    </div>
  );
}
