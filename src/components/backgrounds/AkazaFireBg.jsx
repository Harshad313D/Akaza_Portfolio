"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export function AkazaFireBg() {
  const ref = useRef(null);

  useEffect(() => {
    let renderer, scene, camera, akaza;

    async function loadAkazaShader() {
      const module = await import(
        "https://cdn.jsdelivr.net/gh/JSLow13/threejs-effects/dist/akaza-distortion.esm.js"
      );
      return module.AkazaDistortion;
    }

    async function start() {
      const AkazaDistortion = await loadAkazaShader();

      // Renderer
      renderer = new THREE.WebGLRenderer({ alpha: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      ref.current.appendChild(renderer.domElement);

      // Scene + Camera
      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      akaza = new AkazaDistortion({
        opacity: 0.4,
        blend: "screen",
      });

      scene.add(akaza.mesh);

      function animate() {
        requestAnimationFrame(animate);
        akaza.update();
        renderer.render(scene, camera);
      }
      animate();
    }

    start();

    return () => {
      if (renderer) renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={ref}
      className="fixed inset-0 w-full h-full"
      style={{
        backgroundImage: "url('/akaza.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        filter: "brightness(0.6)",
      }}
    />
  );
}
