"use client";

export default function FeedbackSection() {
  return (
    <section
      id="feedback"
      className="py-16 px-4 md:px-20 bg-forestGreen text-white"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold">Give Feedback</h2>
        <p className="text-white/80 text-lg md:text-xl max-w-3xl mx-auto">
          Your feedback helps us improve G-Agric. Share your thoughts below.
        </p>
      </div>

      <div className="flex justify-center">
        <iframe
          src="https://docs.google.com/forms/d/e/1FAIpQLSc1tKAFQhipfghtJCp_KMoAGMR5SqN1TpKLHie7sK4MD2Fj3A/viewform?embedded=true"
          width="640"
          height="2002"
        //   frameborder="0"
        //   marginheight="0"
        //   marginwidth="0"
        >
          Loading…
        </iframe>
      </div>
    </section>
  );
}
