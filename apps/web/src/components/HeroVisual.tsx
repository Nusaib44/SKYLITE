import { useMemo, useRef } from "react";
import { Color, DirectionalLight, Vector3 } from "three";
import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

type Props = {
  lightDir: { x: number; y: number };
};

export function HeroVisual({ lightDir }: Props) {
  const base = useMemo(() => new Color("#0B1020"), []);
  const gold = useMemo(() => new Color("#C8A45D"), []);
  const lightRef = useRef<DirectionalLight>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const light = lightRef.current;
    if (light) {
      const target = new Vector3(3 + lightDir.x * 1.2, 3 + lightDir.y * 1.2, 2.6);
      light.position.lerp(target, 0.08);
    }
  });

  return (
    <group>
      <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.8}>
        <mesh>
          <torusKnotGeometry args={[0.7, 0.22, 220, 24]} />
          <meshStandardMaterial color={gold} metalness={0.85} roughness={0.25} />
        </mesh>
      </Float>
      <mesh position={[0, 0, -1.7]}>
        <sphereGeometry args={[3.4, 32, 32]} />
        <meshStandardMaterial color={base} metalness={0.2} roughness={0.95} />
      </mesh>
      <directionalLight ref={lightRef} position={[3, 3, 2.6]} intensity={1.35} color={gold} />
    </group>
  );
}
