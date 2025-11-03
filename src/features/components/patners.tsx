// components/Partners.tsx
import PartnerCard from "./partnerCard";
import miic from "../../../public/sponsors/miic.jpg";

const partners = [
  {
    logo: miic,
    name: "Makerere Innovation and Incubation Center",
    contact: "info@miichub.com",
  },
//   {
//     logo: "/partners/mengo.png",
//     name: "Mengo Branch",
//     contact: "contact@mengo.org",
//   },
//   {
//     logo: "/partners/macay.png",
//     name: "Macay High",
//     contact: "macay@edu.org",
//   },
//   {
//     logo: "/partners/central.png",
//     name: "Central Division",
//     contact: "central@tfa.com",
//   },
];

export default function Partners() {
  return (
    <section className="py-2 bg-linear-to-r from-mildGreen/10 via-white to-coffee/10">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-forest">
          Our Partners
        </h2>
        <p className="text-coffee/70 text-sm sm:text-base">
          Collaborating with trusted institutions and communities.
        </p>
      </div>

      <div className="flex overflow-x-auto gap-4 sm:gap-6 px-4 sm:px-8 scrollbar-thin scrollbar-thumb-forest/30 scrollbar-track-transparent">
        {partners.map((p, i) => (
          <PartnerCard key={i} logo={p.logo} name={p.name} contact={p.contact} />
        ))}
      </div>
    </section>
  );
}
