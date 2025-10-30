"use client";

import Image from "next/image";
import { TeamCardProps } from "@/features/types/teamCard";

export default function TeamCard({
  name,
  program,
  college,
  role,
  imageSrc,
  altText,
  email,
}: TeamCardProps) {
  return (
    <div className="flex flex-col items-center bg-coffe rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300 p-4">
      {/* Profile Picture */}
      <div className="relative w-32 h-32 rounded-full overflow-hidden mb-4">
        <Image
          src={imageSrc}
          alt={altText || name}
          fill
          className="object-cover"
        />
      </div>

      {/* Text Info */}
      <div className="text-center">
        <h3 className="text-xl md:text-2xl font-bold text-dark">{name}</h3>
        <p className="text-dark/70 text-sm md:text-base">{program}</p>
        <p className="text-dark/70 text-sm md:text-base">{college}</p>
        <p className="text-dark/70 text-sm md:text-base">{email}</p>
        <p className="text-forestGreen font-semibold mt-2">{role}</p>
        
      </div>
    </div>
  );
}
