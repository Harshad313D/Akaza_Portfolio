// src/components/AkazaVideoShowcase.jsx

import React from "react";
import { motion } from "framer-motion";

// 1. IMPORTANT: Replace this with your actual video path!
const AKAZA_VIDEO_SOURCE = "/akaza.mp4";

// The animation variants (shadcn-style slide-and-fade)
const videoSectionVariants = {
  // Starts off-screen (top) and is transparent
  hidden: {
    y: "-100vh",
    opacity: 0,
    transition: { duration: 0.5 },
  },
  // Slides down into full view and fades in
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 70,
      damping: 15,
      duration: 1.2,
    },
  },
  // Slides up out of view and fades out
  exit: {
    y: "-100vh",
    opacity: 0,
    transition: { duration: 0.5, ease: "easeInOut" },
  },
};

/**
 * A full-screen section featuring a looping background video,
 * animated entrance/exit, and overlaid content.
 * * @param {function} onReturnClick - Callback function to transition back to the hero section.
 */
const AkazaVideoShowcase = ({ onReturnClick }) => {
  return (
    // The main container is set to be the size of the viewport (h-screen)
    // and uses Framer Motion for the slide animation.
    <motion.div
      className="relative w-full h-screen overflow-hidden snap-start"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={videoSectionVariants}
    >
      {/* 1. Full-Screen Video Element */}
      <video
        className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2 z-0"
        src={AKAZA_VIDEO_SOURCE}
        autoPlay
        loop
        muted
        playsInline // Important for auto-playing on mobile
      >
        Your browser does not support the video tag.
      </video>

      {/* 2. Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-black/40 z-10" />

      {/* 3. Overlaid Content (Title and Button) */}
      <div className="relative z-20 w-full h-full flex items-center justify-center">
        <div className="text-center text-white p-8 bg-black/50 rounded-lg shadow-2xl backdrop-blur-sm">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 font-sans tracking-wide">
            The Upper Rank Three Showcase
          </h2>
          <p className="text-xl md:text-2xl font-light italic">
            Power and precision in motion.
          </p>

          <button
            onClick={onReturnClick}
            className="mt-10 px-8 py-3 text-lg font-semibold 
                       border-2 border-white text-white rounded-full transition duration-300
                       hover:bg-white hover:text-black hover:scale-105"
          >
            Return to Title
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default AkazaVideoShowcase;
