export default function Tagline() {
  return (
     <section className="bg-coffe px-4 md:px-8 py-8 flex flex-col space-y-6">
          <article className="space-y-4">
            <p className="text-center text-base sm:text-lg md:text-2xl">
              Join a network of farmers and agri-produce buyers transforming
              agriculture together.
            </p>
            <p className="text-center text-base sm:text-lg md:text-2xl">
              GAgric helps farmers and buyers grow efficiently, connect to
              bigger markets and earn instant payments.
            </p>
            <p className="text-center text-base sm:text-lg md:text-2xl">
              From weather and soil alerts to digital payments we’ve got your
              back every step of the way.
            </p>
          </article>
          {/* <div className="text-center">
            <Link
              to="/auth/signup"
              className="inline-block font-semibold underline text-base sm:text-lg md:text-2xl"
            >
              Get Started Today For Free
            </Link>
          </div> */}
        </section>
  );
}    