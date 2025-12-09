// AkazaScene.jsx - Main Component File
import React, { useRef, Suspense, useMemo } from "react";
import { Canvas, useLoader, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, Html, Stars } from "@react-three/drei";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import * as THREE from "three"; // Added for Math and Materials
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import MangaGallery from "../common/MangaGallary";

// -------------------
// 1. Akaza Model Component
// -------------------
const AkazaModel = () => {
  const meshRef = useRef();

  const gltf = useLoader(GLTFLoader, "./models/akaza.glb", (loader) => {
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("https://www.gstatic.com/draco/v1/decoders/");
    loader.setDRACOLoader(dracoLoader);
  });

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Very slow breathing/idle rotation
      meshRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <primitive
      ref={meshRef}
      object={gltf.scene}
      scale={2.0}
      position={[0,1.9, 0]}
    />
  );
};

// -------------------
// NEW: Wooden Logs Component
// -------------------
const WoodenLogs = () => {
  return (
    <group position={[0, -1.2, 0]}>
      {/* Main Center Log (Akaza stands here) */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 18, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 8, 16]} />
        <meshStandardMaterial color="#3d2817" roughness={0.9} />
      </mesh>

      {/* Supporting Log Left */}
      <mesh rotation={[0, 0.2, Math.PI / 2]} position={[-1.5, 0, 1]}>
        <cylinderGeometry args={[1, 1, 9, 16]} />
        <meshStandardMaterial color="#4a3c31" roughness={0.9} />
      </mesh>

      {/* Supporting Log Right */}
      <mesh rotation={[0, -0.2, Math.PI / 2]} position={[1.5, -0.2, -1]}>
        <cylinderGeometry args={[1.1, 1.1, 9, 16]} />
        <meshStandardMaterial color="#2e1e11" roughness={0.9} />
      </mesh>
    </group>
  );
};
function Shrine() {
  const gltf = useLoader(
    GLTFLoader,
    "/models/shrine.glb",

    (loader) => {
      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath("/draco/");
      loader.setDRACOLoader(dracoLoader);
    }
  );
  //   console.log("gltf", gltf);
  const updatedScene = useMemo(() => {
    if (!gltf || !gltf.scene) return null;
    const scene = gltf.scene.clone();

    scene.position.set(0, -5, 0);
    scene.scale.set(0.015,0.015,0.015);
    scene.rotation.set(0, 0, 0);

    scene.traverse((child) => {
      if (child.isMesh) {
       
        if (child.material.map)
          child.material.map.encoding = THREE.sRGBEncoding;
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    return scene;
  }, [gltf]);

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[5, 20, 15]}
        intensity={1.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      {updatedScene && <primitive object={updatedScene} />}
    </>
  );
}
function Background({ imageUrl = "images/bg1.jpeg" }) {
  const { scene } = useThree();
  const texture = useLoader(THREE.TextureLoader, imageUrl);

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.mapping = THREE.EquirectangularReflectionMapping;

  scene.background = texture;

  return null;
}

function OptimizedPointLights() {
  const lightRefs = useRef([]);
  const { scene } = useThree();

  // Memoize positions so they don't recreate on every render
  const positions = useMemo(
    () => [
      [0, 15, 10],
      [0, 25, 20],
      [-10, 30, 40],
      [10, 30, 40],
      [0, 30, 70],
    ],
    []
  );

  // Shared light properties
  const lightConfig = useMemo(
    () => ({
      color: "#ffd000",
      intensity: 50, // Reduced from 200
      distance: 60, // Reduced from 100
      decay: 2, // Standard physically accurate decay
    }),
    []
  );

  return (
    <>
      {positions.map((pos, i) => (
        <pointLight
          key={i}
          ref={(el) => (lightRefs.current[i] = el)}
          position={pos}
          castShadow={false} // Explicitly disable shadows if not needed
          {...lightConfig}
        />
      ))}
    </>
  );
}
// -------------------
// NEW: Water Surface Component
// -------------------
const WaterSurface = () => {
  return (
    // Placed slightly above the center point of the logs, but below Akaza's feet
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0,-4.5, 0]}>
      <planeGeometry args={[50, 50]} />
      <meshStandardMaterial
        color="#001d3d"
        transparent
        opacity={0.8}
        roughness={0.1}
        metalness={0.8}
      />
    </mesh>
  );
};

// -------------------
// NEW: Lighting Blobs (Floating Orbs)
// -------------------
const FloatingBlob = ({ position, color, offset }) => {
  const ref = useRef();

  useFrame((state) => {
    if (ref.current) {
      // Bobbing up and down
      ref.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 2 + offset) * 0.3;
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.15, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        toneMapped={false}
      />
      {/* Local light for the blob */}
      <pointLight color={color} intensity={2} distance={3} decay={2} />
    </mesh>
  );
};

const LightingBlobs = () => {
  return (
    <group>
      <FloatingBlob position={[-2, 0, 2]} color="#ff00aa" offset={0} />
      <FloatingBlob position={[2, 1, -1]} color="#00ffff" offset={2} />
      <FloatingBlob position={[-1.5, 2, -2]} color="#ff00aa" offset={4} />
      <FloatingBlob position={[1.5, -0.5, 2.5]} color="#00ffff" offset={1} />
    </group>
  );
};

// -------------------
// 2. Lighting Setup Component
// -------------------
const Lighting = () => {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight
        position={[-4, 3, 5]}
        intensity={10}
        color="#00ffff"
        castShadow
      />
      <pointLight
        position={[4, 1, -5]}
        intensity={8}
        color="#ff00aa"
        castShadow
      />
      <directionalLight position={[0, 5, 5]} intensity={0.5} color="#ffffff" />
    </>
  );
};


// -------------------
// 3. Main Scene Component
// -------------------
const AkazaPortfolioPage = () => {
  const modelPath = "/models/akaza.glb";

  return (
    <div
      className="w-full min-h-screen relative bg-cover bg-center"
      style={{ backgroundImage: "url('/images/bg1.jpeg')" }}
    >
      <div className="w-full h-[480px]">
        <Canvas
          shadows
          camera={{ position: [0, 1.5, 6], fov: 50 }}
          style={{ touchAction: "none" }}
          gl={{ alpha: true }}
        >
          <Suspense
            fallback={
              <Html center>
                <div className="text-white text-lg animate-pulse font-sans">
                  Akaza is comming...
                </div>
              </Html>
            }
          >
            <WaterSurface />
            {/* <WoodenLogs /> */}
            <LightingBlobs />
            <Shrine />

            <AkazaModel modelPath={modelPath} />
            <EffectComposer>
              <Bloom intensity={0.4} />
            </EffectComposer>
            <Stars />
            <ambientLight intensity={0.2} color={"#02e6ff"} />
            <OptimizedPointLights />
            <OrbitControls
              enableDamping
              dampingFactor={0.15}
              rotateSpeed={0.5}
              maxDistance={20}
              minDistance={5}
              // Target adjusted to focus on Akaza's torso/legs area
              target={[0, 2, 0]}
              enablePan={false}
              // Limit the vertical angle so you can't go under the water
              maxPolarAngle={Math.PI / 2 - 0.1}
            />

            <primitive object={new THREE.AxesHelper(400)} />
          </Suspense>
        </Canvas>
      </div>
      <MangaGallery />
    </div>
  );
};

export default AkazaPortfolioPage;

// // AkazaScene.jsx - Main Component File
// import React, { useRef, Suspense } from "react";
// import { Canvas, useLoader, useFrame } from "@react-three/fiber";
// import { OrbitControls, Environment, Html } from "@react-three/drei";
// import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
// import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
// // Removed unused THREE import as it's not strictly necessary for this setup

// // -------------------
// // 1. Akaza Model Component (Handles loading and subtle rotation)
// // -------------------
// const AkazaModel = ({ modelPath }) => {
//   const meshRef = useRef();

//   // Load the GLTF file with Draco compression
//   const gltf = useLoader(GLTFLoader, modelPath, (loader) => {
//     const dracoLoader = new DRACOLoader();
//     dracoLoader.setDecoderPath("https://www.gstatic.com/draco/v1/decoders/");
//     loader.setDRACOLoader(dracoLoader);
//   });

//   // Subtle continuous rotation
//   useFrame((state, delta) => {
//     if (meshRef.current) {
//       meshRef.current.rotation.y += delta * 0.1; // Slower rotation
//     }
//   });

//   // NOTE: For "on touch/hover animations," you'd use a state variable
//   // and react to onPointerOver/onPointerOut on the <primitive> component.
//   // Example: <primitive onPointerOver={() => { /* grow scale slightly */ }} />

//   return (
//     <primitive
//       ref={meshRef}
//       object={gltf.scene}
//       scale={2.0}
//       position-y={-1.5}
//     />
//   );
// };

// // -------------------
// // 2. Lighting Setup Component (Dramatic dual-color lighting)
// // -------------------
// const Lighting = () => {
//   return (
//     <>
//       <ambientLight intensity={0.2} />

//       {/* Blue/Cyan Key Light */}
//       <pointLight
//         position={[-4, 3, 5]}
//         intensity={10}
//         color="#00ffff"
//         castShadow
//       />

//       {/* Pink/Magenta Rim Light (Akaza's theme) */}
//       <pointLight
//         position={[4, 1, -5]}
//         intensity={8}
//         color="#ff00aa"
//         castShadow
//       />

//       {/* Small light from the front */}
//       <directionalLight position={[0, 5, 5]} intensity={0.5} color="#ffffff" />
//     </>
//   );
// };

// // -------------------
// // 3. Main Scene Component (The 70% Canvas and Scrollable Content)
// // -------------------
// const AkazaPortfolioPage = () => {
//   // Assuming the model is in the public folder as /models/akaza.glb
//   const modelPath = "/models/akaza.glb";

//   return (
//     <div className="w-full min-h-screen">
//       {/* The Canvas Container: Takes up 70% of the viewport height (h-[70vh])
//         and is the non-scrollable area where the model is displayed.
//       */}
//       <div className="w-full h-[70vh] bg-gray-900 overflow-hidden relative">
//         <Canvas
//           shadows
//           camera={{ position: [0, 1.5, 4], fov: 50 }}
//           // touchAction: 'none' is crucial for preventing the canvas from
//           // hijacking touch-scroll events and helps the main page scroll instead.
//           style={{ touchAction: "none" }}
//         >
//           <Suspense
//             fallback={
//               <Html center>
//                 <div className="text-white text-lg animate-pulse font-sans">
//                   Loading Akaza...
//                 </div>
//               </Html>
//             }
//           >
//             <Environment preset="night" />
//             <Lighting />
//             <AkazaModel modelPath={modelPath} />

//             {/* OrbitControls: Allows the user to rotate/zoom the model */}
//             <OrbitControls
//               enableDamping
//               dampingFactor={0.15}
//               rotateSpeed={0.5}
//               maxDistance={8}
//               minDistance={2}
//               target={[0, 1.5, 0]}
//               // IMPORTANT: disable all touch-based scrolling controls
//               // that might conflict with the page scroll.
//               enablePan={false} // Prevents dragging on the canvas from panning the camera
//             />
//           </Suspense>
//         </Canvas>
//       </div>

//       {/* Regular React Page Content: This section is what users scroll down into.
//         It naturally appears after the fixed-height canvas.
//       */}
//       <div className="w-full bg-white p-8 md:p-16">
//         <h2 className="text-4xl font-bold mb-6 text-gray-800">
//           Scrollable Content Below the Akaza Experience
//         </h2>
//         <p className="text-lg mb-4 text-gray-600">
//           This is the regular React content area. When the user scrolls over the
//           **70% Canvas**, they simply continue scrolling down to this section.
//           The canvas interaction (rotating Akaza) only happens when you **click
//           and drag** (desktop) or **two-finger touch** (mobile) within the
//           canvas area.
//         </p>
//         <div className="h-[1000px] bg-gray-50 border border-gray-200 p-8 mt-8">
//           <p className="font-semibold text-gray-700">
//             A large block of content to demonstrate scrolling.
//           </p>
//           {/* Add more content here to ensure the page is scrollable */}
//           <p className="mt-4 text-gray-500">
//             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
//             eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
//             ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
//             aliquip ex ea commodo consequat. Duis aute irure dolor in
//             reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
//             pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
//             culpa qui officia deserunt mollit anim id est laborum.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AkazaPortfolioPage;
