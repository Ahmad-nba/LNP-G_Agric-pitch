import CoreBenefits from "./coreBenefits";
import HowItWorks from "./howItWorksSection";
import image from "../../../public/hero/heroimage2.jpg";
export default function Tagline() {
  return (
    <section className="bg-coffe  md:px-0 py-8 flex flex-col space-y-6">
      <article className="space-y-4 ">
        <p className="text-center text-base sm:text-lg md:text-2xl">
          Join a connected network of farmers and agri-suppliers transforming
          the future of agriculture.
        </p>
        <p className="text-center text-base sm:text-lg md:text-2xl">
          Our AI-powered triple-impact model helps medium to large-scale farmers
          boost productivity, access premium markets, and get paid instantly.
        </p>
        <p className="text-center text-base sm:text-lg md:text-2xl">
          From real-time weather and soil insights to seamless digital payments
          — we’ve got your back every step of the way.
        </p>
      </article>
      {/* illustrated how-it works and quantified impact */}
      <article
        className="relative bg-fixed bg-cover bg-left bg-no-repeat py-20 space-y-4"
        style={{
          backgroundImage: `url(${image.src})`,
        }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40 z-0"></div>

        {/* Content */}
        <div className="relative z-10 space-y-4">
          <HowItWorks />
          <CoreBenefits />
        </div>
      </article>
    </section>
  );
}
