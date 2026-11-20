import HeroSection from "./HeroSection";
import Features from "./Features";
import PromoBanner from "./PromoBanner";

export default function HomePage() {
  return (
    <section className="flex flex-col  px-80 w-full text-xl font-main-2  text-gray-700 select-none  ">
      <HeroSection />
      <Features />
      <PromoBanner />
    </section>
  );
}
