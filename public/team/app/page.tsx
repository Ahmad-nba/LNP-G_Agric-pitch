import HeroCarousel from "@/features/components/carousel";
import NavBar from "@/features/components/navbar";
import ProblemSection from "@/features/components/problemSection";
import SolutionSection from "@/features/components/solutionSection";
import Tagline from "@/features/components/tagline";

export default function Home() {
  return (
    <>
      <header className="">
        <NavBar />
        {/* carousel --- */}
        <HeroCarousel />
        {/* tagline --- */}
        <Tagline />
      </header>
      <main>
        <ProblemSection />
        <SolutionSection />
      </main>
    </>
  );
}
