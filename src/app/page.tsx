import HeroCarousel from "@/features/components/carousel";
import Footer from "@/features/components/footer";
import NavBar from "@/features/components/navbar";
import Partners from "@/features/components/patners";
import ProblemSection from "@/features/components/problemSection";
import SolutionSection from "@/features/components/solutionSection";
import Tagline from "@/features/components/tagline";
import MeetTheTeam from "@/features/components/teamSection";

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
      <footer>
        <MeetTheTeam />
        <Partners />
        <Footer />
      </footer>
    </>
  );
}
