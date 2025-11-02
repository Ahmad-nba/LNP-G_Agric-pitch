"use client";
import { ReactNode } from "react";

interface BenefitCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function BenefitCard({ icon, title, description }: BenefitCardProps) {
  return (
    <div className="flex flex-col items-center text-center bg-linear-to-b from-green-100 to-white p-8 rounded-2xl shadow-md hover:shadow-lg transition duration-300">
      <div className="text-5xl text-green-800 mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-green-900 mb-2">{title}</h3>
      <p className="text-gray-700 text-sm md:text-base">{description}</p>
    </div>
  );
}
