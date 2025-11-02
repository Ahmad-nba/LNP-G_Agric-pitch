"use client";
import StepCard from "./steps";
import { FaRobot, FaTractor, FaStore } from "react-icons/fa";
import { MdPhonelink } from "react-icons/md";


export default function HowItWorks() {
  const steps = [
    {
      icon: <MdPhonelink />,
      title: "Onboard Your Farm",
      description:
        "Easily register your farm and input key details to get started with G-Agric.",
    },
    {
      icon: <FaRobot />,
      title: "AI-Powered Insights",
      description:
        "Get personalized weather, soil, and yield forecasts tailored to your farm for better decision-making.",
    },
    {
      icon: <FaTractor />,
      title: "Access Reliable Suppliers",
      description:
        "Connect with trusted, affordable suppliers for seeds, fertilizers, and tools at competitive prices.",
    },
    {
      icon: <FaStore />,
      title: "Sell to Premium Buyers",
      description:
        "List your produce in our digital marketplace and receive instant payments from verified buyers.",
    },
  ];

  return (
    <section className="py-16 " id="how-it-works">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-coffe mb-12">
          How G-Agric Works
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <StepCard
              key={index}
              icon={step.icon}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
