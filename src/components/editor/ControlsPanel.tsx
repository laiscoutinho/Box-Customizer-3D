import { useBoxStore } from "../../features/box/boxStore";

export default function ControlsPanel() {
  const setColor = useBoxStore((s) => s.setColor);

  return (
    <div style={{ padding: 16 }}>
      <h2>Editor</h2>

      <button onClick={() => setColor("#ff0000")}>
        Vermelho
      </button>

      <button onClick={() => setColor("#0000ff")}>
        Azul
      </button>
    </div>
  );
}