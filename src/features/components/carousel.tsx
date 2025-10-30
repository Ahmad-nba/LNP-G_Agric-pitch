"use client";

import Slider from "react-slick";
import Image from "next/image";
import Link from "next/link";
import hero1 from "../../../public/hero/heroimage1R.jpg";
import hero2 from "../../../public/hero/heroimage2.jpg";

export default function HeroCarousel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: false,
    arrows: false,
    adaptiveHeight: true,
  };

  const images = [hero1, hero2];

  return (
    <div
      className="relative h-60 md:h-[300px] bg-cover bg-center  overflow-hidden"
      id="home"
    >
      <Slider {...settings} className="w-full">
        {images.map((src, idx) => (
          <div key={idx}>
            <div className="relative h-[260px] sm:h-[350px] md:h-[500px] overflow-hidden">
              {/* Background Image */}
              <Image
                src={src}
                alt={`Hero ${idx + 1}`}
                fill
                className="object-cover"
                priority={idx === 0}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-linear-to-b from-black/50 to-black/70 z-10" />

              {/* Text & Button */}
              <div className="relative z-20 flex flex-col items-center justify-start text-center h-full px-4 md:px-20 space-y-6">
                <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-black leading-tight max-w-3xl">
                  Grow Smart. Sell Better. Earn More.
                </h1>
                <Link href="https://docs.google.com/forms/d/e/1FAIpQLSc1tKAFQhipfghtJCp_KMoAGMR5SqN1TpKLHie7sK4MD2Fj3A/viewform?usp=header">
                  <button className="bg-forestGreen text-white font-semibold text-lg md:text-2xl px-6 py-3 rounded-lg hover:bg-mildGreen transition-all duration-200">
                    Give Feedback
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
