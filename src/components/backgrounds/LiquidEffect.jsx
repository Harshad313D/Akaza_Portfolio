"use client";
import { useEffect, useRef } from "react";

export function LiquidEffect() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const script = document.createElement("script");
    script.type = "module";

    script.textContent = `
      import LiquidBackground from 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.22/build/backgrounds/liquid1.min.js';

      const canvas = document.getElementById('liquid-bg');
      const app = LiquidBackground(canvas);

      app.loadImage('/akaza.jpg').catch(err => console.error(err));

      app.liquidPlane.material.metalness = 0.7;
      app.liquidPlane.material.roughness = 0.25;
      app.liquidPlane.uniforms.displacementScale.value = 1.6;

      app.setRain(false);
      window.__liquidApp = app;
    `;

    document.body.appendChild(script);

    return () => {
      window.__liquidApp?.dispose?.();
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full touch-none">
      <canvas
        ref={canvasRef}
        id="liquid-bg"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  );
}

// "use client";

// import { useEffect, useRef } from "react";
// import { Menu } from "lucide-react";

// export function LiquidEffectAnimation() {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     if (!canvasRef.current) return;

//     const script = document.createElement("script");
//     script.type = "module";

//     script.textContent = `
//       import LiquidBackground from 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.22/build/backgrounds/liquid1.min.js';

//       const canvas = document.getElementById('liquid-canvas');
//       if (canvas) {
//         const app = LiquidBackground(canvas);

//         // Load local image from public folder
//         // app.loadImage('/mybg.jpg');
//         console.log("Loading image...");
// app.loadImage('/akaza.jpg').catch(err => console.error("Image failed:", err));

//         app.liquidPlane.material.metalness = 0.7;
//         app.liquidPlane.material.roughness = 0.25;
//         app.liquidPlane.uniforms.displacementScale.value = 1.6;

//         app.setRain(false);
//         window.__liquidApp = app;
//       }
//     `;

//     document.body.appendChild(script);
//     return () => {
//       if (window.__liquidApp?.dispose)
//         window.__liquidApp.dispose();
//       document.body.removeChild(script);
//     };
//   }, []);

//   return (
//     <div className="fixed inset-0 w-full h-full overflow-hidden touch-none">
//       {/* BACKGROUND CANVAS */}
//       <canvas
//         ref={canvasRef}
//         id="liquid-canvas"
//         className="fixed inset-0 w-full h-full"
//       />

//       {/* 🌙 MINIMAL ARTISTIC NAVBAR */}
//       <header className="absolute top-0 left-0 w-full z-50 pointer-events-auto">
//         <div className="flex items-center justify-between px-10 py-6">
//           {/* LOGO */}
//           <div className="text-white font-space tracking-widest text-xl font-thin drop-shadow">
//             HexusDev
//           </div>

//           {/* NAV LINKS */}
//           <nav
//             className="hidden md:flex gap-10 text-white/80 text-md font-medium font-space tracking-wide z-50
//     bg-white/10 backdrop-blur-md rounded-full px-8 py-3 border border-white/20"
//           >
//             <a className="hover:text-amber-400 cursor-pointer transition-all">Work</a>
//             <a className="hover:text-amber-400 cursor-pointer transition-all">About</a>
//             <a className="hover:text-amber-400 cursor-pointer transition-all">Contact</a>
//           </nav>
//           {/* MOBILE MENU */}
//           <button className="md:hidden text-white">
//             <Menu size={26} />
//           </button>
//         </div>
//       </header>

//       {/* 🌟 HERO SECTION */}
//       <div className="absolute inset-0 flex flex-col justify-end z-40 pointer-events-none px-10 pb-16">
//         {/* NAME — Left side above */}
//         <p
//           className="
//             text-amber-400
//             text-6xl
//             font-['Poppins']
//             font-light
//             tracking-wider
//             text-start
//             ml-24
//             mb-[-20px]
//             z-40"
//         >
//           Akaza's
//         </p>

//         {/* BIG FULL-WIDTH PORTFOLIO TEXT */}
//         <h1
//           className="
//     text-center
//     text-white
//     font-Playfair font-extrabold
//     tracking-tight
//     **drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]** text-[15vw] leading-none
//     uppercase
//     **mix-blend-overlay**
//   "
//           style={{
//             mixBlendMode: "overlay",
//             filter: "url(#shadow)", // Optional: If you need a more advanced shadow
//           }}
//         >
//           Portfolio
//         </h1>
//       </div>
//     </div>
//   );
// }
