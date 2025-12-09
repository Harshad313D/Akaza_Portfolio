"use client";
import React, { useRef, useEffect } from "react";
import { LiquidEffect } from "../backgrounds/LiquidEffect";
// Removed: import gsap from "gsap"; // Import GSAP

// Dummy data for the gallery items
const galleryData = [
  {
    title: "Destructive Kill Style: Compass Needle",
    details: [
      "A fighting aura that detects fighting spirit.",
      "Grants precognition and enhanced attack power.",
      "The signature technique.",
    ],
    characterImage:
      "https://placehold.co/100x120/ff8c00/ffffff?text=Akaza+Head", // Placeholder image
    color: "#ff8c00", // Gold/Orange
    bgColor: "#4b2200", // Not used for subtle BG, kept for color reference
  },
  {
    title: "Air Type: Disorder",
    details: [
      "An incredibly quick barrage of pressure-point strikes.",
      "Creates massive shockwaves that travel through the air.",
      "Effective for long-range combat.",
    ],
    characterImage:
      "https://placehold.co/100x120/00bfff/ffffff?text=Akaza+Full", // Placeholder image
    color: "#00bfff", // Deep Sky Blue
    bgColor: "#00204d",
  },
  {
    title: "Afterglow of the Setting Sun",
    details: [
      "The ultimate technique using all his demon arts.",
      "A continuous, overwhelming flurry of attacks.",
      "Used primarily against Hashira-level opponents.",
    ],
    characterImage:
      "https://placehold.co/100x120/ff007f/ffffff?text=Akaza+Punch", // Placeholder image
    color: "#ff007f", // Rose
    bgColor: "#4d0026",
  },
  {
    title: "Vigilant: Thousand Palm Flash",
    details: [
      "Rapid-fire physical attacks at lightning speed.",
      "Used for defensive parrying and offensive counter-attacks.",
      "Can shatter swords on impact.",
    ],
    characterImage:
      "https://placehold.co/100x120/cc00ff/ffffff?text=Akaza+Pose", // Placeholder image
    color: "#cc00ff", // Dark Violet
    bgColor: "#33004d",
  },
];

// Helper hook to load GSAP from CDN and hold the reference
const useGsap = () => {
  const gsapRef = useRef(null);
  useEffect(() => {
    const scriptId = "gsap-cdn-script";
    if (typeof window !== "undefined" && window.gsap) {
      gsapRef.current = window.gsap;
      return;
    }

    if (typeof document !== "undefined" && document.getElementById(scriptId))
      return;

    if (typeof document !== "undefined") {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src =
        "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js";
      script.onload = () => {
        gsapRef.current = window.gsap;
      };
      document.head.appendChild(script);
    }

    return () => {
      // Optional cleanup if needed
    };
  }, []);
  return gsapRef;
};

const MangaGalleryRow = ({ data, index }) => {
  const rowRef = useRef(null);
  const imageRef = useRef(null);
  const gsapRef = useGsap();
  const isOdd = index % 2 !== 0; // For alternating layout

  const handleMouseEnter = () => {
    const gsap = gsapRef.current;
    if (!gsap) return;

    // Subtle lift and scale for professional feel
    gsap.to(rowRef.current, {
      y: -4, // Subtle lift
      scale: 1.01,
      // Stronger box shadow for a professional "floating" look
      boxShadow: `0 20px 30px -10px rgba(0, 0, 0, 0.5), 0 0 10px 0 ${data.color}33`, // Subtle color glow
      backgroundColor: "rgba(31, 41, 55, 0.8)", // Increase opacity slightly
      duration: 0.3,
      ease: "power2.out",
    });
    // Highlight the character image
    gsap.to(imageRef.current, {
      scale: 1.1,
      filter: "grayscale(0) drop-shadow(0 0 8px rgba(255, 255, 255, 0.7))",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    const gsap = gsapRef.current;
    if (!gsap) return;

    // Reset to subtle initial state
    gsap.to(rowRef.current, {
      y: 0,
      scale: 1,
      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.3)", // Reset initial soft shadow
      backgroundColor: "rgba(31, 41, 55, 0.5)", // Reset initial opacity
      duration: 0.3,
      ease: "power2.out",
    });
    // Reset image
    gsap.to(imageRef.current, {
      scale: 1,
      filter: "grayscale(70%) drop-shadow(0 0 0 transparent)",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <div
      ref={rowRef}
      className="relative my-8 p-6 md:p-8 cursor-pointer text-gray-100 rounded-xl transition-all duration-300 ease-out"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      // Clean, professional initial styling (dark, slightly transparent)
      style={{
        backgroundColor: "rgba(31, 41, 55, 0.5)", // Subtle dark transparency
        borderLeft: `4px solid ${data.color}`, // Accent color line
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.3)", // Soft initial shadow
      }}
    >        
    {/* <LiquidEffect /> */}
    
      <div
        className={`flex flex-col md:flex-row ${
          isOdd ? "md:flex-row-reverse" : "md:flex-row"
        } items-start gap-6`}
      >
        {/* Character Image (Integrated as a Badge) */}
        <div className="flex-shrink-0 w-full md:w-32 flex justify-start md:justify-center">
          <div
            className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-4"
            style={{ borderColor: data.color }}
          >
            <img
              ref={imageRef}
              src={data.characterImage}
              alt={`${data.title} character`}
              className={`w-full h-full object-cover transition-all duration-300 ease-out`}
              style={{
                filter: "grayscale(70%)", // Subtle initial grayscale
              }}
              // Placeholder fallback
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://placehold.co/100x120/1e293b/ffffff?text=No+Img";
              }}
            />
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
        </div>

        {/* Description/Details */}
        <div className="flex-grow">
          <h3
            className="text-2xl md:text-3xl font-bold mb-3 tracking-wide transition-colors duration-300"
            style={{ color: data.color }}
          >
            {data.title}
          </h3>
          <ul className="list-disc ml-5 text-gray-300 text-base space-y-2">
            {data.details.map((detail, i) => (
              <li key={i} className="pl-1">
                {detail}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

// Main Exported Component
const MangaGallery = () => {
  const gsapRef = useGsap(); // Get GSAP reference

  // Use a local effect to handle the title styling
  const handleTitleMouseEnter = (e) => {
    const gsap = gsapRef.current;
    if (!gsap) return;
    gsap.to(e.currentTarget, {
      scale: 1.02,
      boxShadow: "0 10px 20px rgba(0,0,0,0.5)",
      duration: 0.3,
    });
  };

  const handleTitleMouseLeave = (e) => {
    const gsap = gsapRef.current;
    if (!gsap) return;
    gsap.to(e.currentTarget, {
      scale: 1,
      boxShadow: "0 5px 10px rgba(0,0,0,0.2)",
      duration: 0.3,
    });
  };

  return (
    <div className="w-full relative z-10 p-4 md:p-12 font-sans min-h-screen bg-transparent">
      {/* Title Section: Clean and Centered */}
      <div
        className="mb-12 p-6 max-w-xl mx-auto text-center bg-gray-900/70 text-white rounded-xl shadow-lg cursor-pointer transition-shadow"
        style={{ boxShadow: "0 5px 10px rgba(0,0,0,0.2)" }}
        onMouseEnter={handleTitleMouseEnter}
        onMouseLeave={handleTitleMouseLeave}
      >
        <h2 className="text-4xl md:text-5xl font-extrabold uppercase tracking-widest text-white">
          Demon Art Techniques
        </h2>
        <p className="text-lg md:text-xl text-yellow-400 mt-2 italic font-medium">
          — Akaza's Signature Styles —
        </p>
      </div>

      {/* Rows Container */}
      <div className="max-w-4xl mx-auto p-4 md:p-6">
        {galleryData.map((data, index) => (
          <MangaGalleryRow key={index} data={data} index={index} />
        ))}
      </div>
    </div>
  );
};

export default MangaGallery;
