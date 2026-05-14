import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import BoxModel from "./BoxModel";

export default function Scene() {
  return (
    <Canvas camera={{ position: [3, 3, 5] }}>
      
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 5, 3]} />

      <BoxModel />

      <OrbitControls />
    </Canvas>
  );
}