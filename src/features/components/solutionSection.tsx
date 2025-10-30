import solutionCards from "../lib/cardSolutions";
import StoryCard from "./card";

export default function SolutionSection() {
  return (
    <section className="py-16 px-4 md:px-20 bg-coffe" id="solution">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
          G-Agric empowers farmers with data, access, and opportunity.
        </h2>
        <p className="text-dark/80 text-lg md:text-xl max-w-3xl mx-auto">
          From soil to sale, we connect every step of the farming journey through intelligent tools and trusted networks.
        </p>
      </div>

      <div className="grid gap-8 md:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {solutionCards.map((card, idx) => (
          <StoryCard
            key={idx}
            title={card.title}
            description={card.description}
            imageSrc={card.imageSrc}
          />
        ))}
      </div>

      <div className="mt-12 text-center text-dark font-semibold text-lg">
        With G-Agric, every farmer becomes a data-driven entrepreneur.
      </div>
    </section>
  );
}