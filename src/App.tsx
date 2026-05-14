import Scene from "./components/three/Scene";
import ControlsPanel from "./components/editor/ControlsPanel";
import './App.css'

function App() {

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div style={{ flex: 1 }}>
        <Scene />
      </div>

      <div style={{ width: 320 }}>
        <ControlsPanel />
      </div>
    </div>
  )
}

export default App
