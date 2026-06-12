"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Earth from "./Earth";
import SpaceBackground from "./StarsBackground";

export default function GlobeScene() {
  return (
    <div className="w-full h-screen bg-black">
      <Canvas camera={{ position: [0, 0, 3] }}>
        {/* Controls */}
        <OrbitControls enableZoom={true} enablePan={false} />

        {/* Lights */}
        <ambientLight intensity={1.2} />

        {/* Space layer */}
        <SpaceBackground />

        {/* Globe */}
        <Earth />
      </Canvas>
    </div>
  );
}