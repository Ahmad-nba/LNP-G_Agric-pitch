"use client";
import BenefitCard from "./coreCard";
import { FaHandshake, FaChartLine } from "react-icons/fa";
import { CgSmartphoneChip } from "react-icons/cg";

export default function CoreBenefits() {
  const benefits = [
    {
      icon: <CgSmartphoneChip />,
      title: "Smart Farming Decisions",
      description:
        "Leverage AI analytics to monitor soil health, predict yield, and plan operations with precision.",
    },
    {
      icon: <FaHandshake />,
      title: "Trusted Supply Network",
      description:
        "Easily find and connect with vetted, cost-efficient input suppliers and reliable logistics partners.",
    },
    {
      icon: <FaChartLine />,
      title: "Growth-Driven Marketplace",
      description:
        "Access premium buyers and receive instant payments — boosting income stability and business growth.",
    },
  ];

  return (
    <section className="py-8 " id="core-benefits">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gold mb-12">
          Core Benefits of Using G-Agric
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
