"use client";
import Navbar from "@/components/common/Navbar";
import { LiquidEffect } from "@/components/backgrounds/LiquidEffect";
import AkazaPortfolioPage from "@/components/3d/Akaza.jsx";

export default function Home() {
  return (
    <div className="relative w-full min-h-screen overflow-x-hidden bg-black">
      <Navbar />

      <section className="relative w-full h-screen overflow-hidden">
        <LiquidEffect />
        {/* <Navbar /> */}

        {/* Hero text */}
        <div className="absolute inset-0 flex flex-col justify-end px-10 pb-20 z-40">
          <p className="text-amber-400 text-6xl font-Playfair font-light tracking-wider ml-12 mb-[-20px]">
            Akaza's
          </p>

          <h1
            className="text-center text-white font-Playfair font-extrabold
                         text-[15vw] leading-none uppercase mix-blend-overlay"
          >
            Portfolio
          </h1>
        </div>
      </section>

      <section className="relative w-full bg-black">
        <AkazaPortfolioPage />
      </section>
    </div>
  );
}
