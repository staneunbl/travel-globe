import { Sphere } from "@react-three/drei";
import { useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { useRef, useState } from "react";
import { Html } from "@react-three/drei";
import { latLngToVector3 } from "@/lib/latlngToVector3";
import { Marker, useGlobeStore } from "@/store/useGlobeStore";
import { markers } from "@/data/markers";
import { MarkerPin } from "./MarkerPin";

export default function Earth() {
  const setSelectedMarker = useGlobeStore((state) => state.setSelectedMarker);
  const selectedMarker = useGlobeStore((state) => state.selectedMarker);
  const texture = useLoader(THREE.TextureLoader, "/globe.jpg");

  return (
    <group>
      {/* Earth */}
      <Sphere args={[1, 64, 64]}>
        <meshStandardMaterial map={texture} />
      </Sphere>

      {/* Markers */}
      {markers.map((m) => {
        const vec = latLngToVector3(m.lat, m.lng, 1.02);
        const position: [number, number, number] = [vec.x, vec.y, vec.z];
        const isSelected = selectedMarker?.lng === m.id;   // fixed comparison

        return (
          <MarkerPin
            key={m.id}
            marker={m}
            position={position}
            isSelected={isSelected}
            onClick={() => setSelectedMarker(m)}
          />
        );
      })}
    </group>
  );
}