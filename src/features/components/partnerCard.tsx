// components/PartnerCard.tsx
import Image, { StaticImageData } from "next/image";

interface PartnerCardProps {
  logo: string | StaticImageData;
  name: string;
  contact: string;
}

export default function PartnerCard({ logo, name, contact }: PartnerCardProps) {
  return (
    <div className="flex items-center gap-3 bg-white/80 dark:bg-coffee/80 backdrop-blur-md rounded-xl px-4 py-3 shadow-md hover:shadow-lg transition-all duration-300 border border-forest/10">
      <Image
        src={logo}
        alt={name}
        width={50}
        height={50}
        className="rounded-full object-contain"
      />
      <div>
        <h3 className="font-semibold text-forest text-sm sm:text-base">{name}</h3>
        <p className="text-xs sm:text-sm text-coffee/80">{contact}</p>
      </div>
    </div>
  );
}
