import { useBoxStore } from "../../features/box/boxStore";

export default function BoxModel() {
  const color = useBoxStore((state) => state.color);

  return (
    <mesh castShadow>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}