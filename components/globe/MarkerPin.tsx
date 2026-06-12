import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef, useState } from "react";
import { Marker } from "@/store/useGlobeStore";

/* ─── MarkerPin ─── */
export function MarkerPin({
  marker,
  position,
  isSelected,
  onClick,
}: {
  marker: Marker;
  position: [number, number, number];
  isSelected: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  const dotRef = useRef<THREE.Mesh>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  const TEAL = "#6ee7c0";
  const WHITE = "#ffffff";

  const color = hovered && !isSelected ? WHITE : TEAL;
  const emissiveIntensity = isSelected ? 1.0 : hovered ? 0.6 : 0.35;
  const targetScale = isSelected ? 1.7 : hovered ? 1.4 : 1.0;

  // Smooth scale lerp on the dot
  useFrame(() => {
    if (dotRef.current) {
      dotRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.12
      );
    }

    // Animate pulse ring outward when selected
    if (pulseRef.current && isSelected) {
      const mat = pulseRef.current.material as THREE.MeshStandardMaterial;
      pulseRef.current.scale.x += 0.012;
      pulseRef.current.scale.y += 0.012;
      pulseRef.current.scale.z += 0.012;
      mat.opacity -= 0.018;

      if (pulseRef.current.scale.x > 2.8) {
        pulseRef.current.scale.set(1, 1, 1);
        mat.opacity = 0.5;
      }
    }

    // Gentle breathe on glow ring when selected
    if (glowRef.current && isSelected) {
      const t = performance.now() * 0.002;
      const s = 1 + Math.sin(t) * 0.08;
      glowRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group position={position}>
      {/* Animated pulse ring — only when selected */}
      {isSelected && (
        <mesh ref={pulseRef}>
          <ringGeometry args={[0.028, 0.036, 32]} />
          <meshStandardMaterial
            color={TEAL}
            transparent
            opacity={0.5}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Static glow halo — selected or hovered */}
      {(isSelected || hovered) && (
        <mesh ref={glowRef}>
          <sphereGeometry args={[0.042, 16, 16]} />
          <meshStandardMaterial
            color={isSelected ? TEAL : WHITE}
            transparent
            opacity={isSelected ? 0.15 : 0.08}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Main dot */}
      <mesh
        ref={dotRef}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = "default";
        }}
      >
        <sphereGeometry args={[0.022, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>

      {/* Tooltip — shown on hover, hidden when selected (sidebar takes over) */}
      {hovered && !isSelected && (
        <Html
          position={[0, 0.09, 0]}
          distanceFactor={4}
          sprite
          style={{ pointerEvents: "none", userSelect: "none" }}
        >
          <div
            style={{
              background: "#111827",
              border: "0.5px solid rgba(110,231,192,0.4)",
              borderRadius: "8px",
              padding: "8px 12px",
              minWidth: "140px",
              maxWidth: "200px",
              fontFamily: "system-ui, sans-serif",
              pointerEvents: "none",
            }}
          >
            {/* Teal dot + name */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "7px",
                marginBottom: marker.description ? "5px" : 0,
              }}
            >
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: "#6ee7c0",
                  flexShrink: 0,
                  boxShadow: "0 0 6px #6ee7c0",
                }}
              />
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#e8eaf0",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {marker.name}
              </span>
            </div>

            {/* Description */}
            {marker.description && (
              <p
                style={{
                  margin: 0,
                  fontSize: "11px",
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.5,
                  whiteSpace: "normal",
                }}
              >
                {marker.description}
              </p>
            )}

            {/* Coords row */}
            <div
              style={{
                marginTop: "6px",
                display: "flex",
                gap: "8px",
                fontSize: "10px",
                color: "rgba(110,231,192,0.7)",
                fontVariantNumeric: "tabular-nums",
                borderTop: "0.5px solid rgba(255,255,255,0.07)",
                paddingTop: "5px",
              }}
            >
              <span>{marker.lat.toFixed(2)}°N</span>
              <span>{marker.lng.toFixed(2)}°E</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}