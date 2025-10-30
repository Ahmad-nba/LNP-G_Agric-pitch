import problemCards from "../lib/cardProblems";
import StoryCard from "./card";


export default function ProblemSection() {
  return (
    <section className="py-16 px-4 md:px-20 bg-mildGreen" id="problem">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
          Farming shouldn’t feel like gambling.
        </h2>
        <p className="text-dark/80 text-lg md:text-xl max-w-3xl mx-auto">
          Across Uganda, thousands of mid-large scale commercial farmers plant each season relying on guesswork, outdated methods, and unpredictable weather.
        </p>
      </div>

      <div className="grid gap-8 md:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {problemCards.map((card, idx) => (
          <StoryCard
            key={idx}
            title={card.title}
            description={card.description}
            imageSrc={card.imageSrc}
          />
        ))}
      </div>

      <div className="mt-12 text-center text-dark font-semibold text-lg">
        Every season ends in frustration instead of reward.
      </div>
    </section>
  );
}