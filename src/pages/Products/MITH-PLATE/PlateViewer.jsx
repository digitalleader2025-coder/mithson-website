// The turnable 3D plate. Kept apart so the 3D engine and model are fetched only when they are shown.
import { Component, Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Bounds, Center, OrbitControls, useGLTF } from '@react-three/drei';
import { PMREMGenerator } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useReducedMotion } from 'framer-motion';
import model from './assets/mith-plate.glb?url';

class Fallback extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { console.warn('3D model not shown', error); this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function Plate({ onReady }) {
  const { scene } = useGLTF(model, false);
  useEffect(() => {
    // these are polymer parts: without this the dark disc shines like metal
    scene.traverse((o) => { if (o.isMesh) o.material.metalness = 0; });
    onReady();
  }, [scene, onReady]);
  return <primitive object={scene} dispose={null} />;
}

const studioLight = ({ gl, scene }) => {
  scene.environment = new PMREMGenerator(gl).fromScene(new RoomEnvironment(), 0.04).texture;
};

export default function PlateViewer({ onReady, onFail }) {
  const [touched, setTouched] = useState(false);
  const still = useReducedMotion();

  return (
    <Fallback onFail={onFail}>
      <div className="plate-model-stage" role="img" aria-label="3D model of MITH PLATE. Drag to turn it.">
        {/* offsetSize measures the box, not its size during the entrance zoom */}
        <Canvas camera={{ position: [0, 1.4, 1.8], fov: 30 }} dpr={[1, 2]} gl={{ alpha: true }} resize={{ offsetSize: true }} onCreated={studioLight}>
          <Suspense fallback={null}>
            <Bounds fit clip observe margin={1.12}>
              <Center><Plate onReady={onReady} /></Center>
            </Bounds>
          </Suspense>
          {/* no zoom, so the mouse wheel still scrolls the page */}
          <OrbitControls makeDefault enableZoom={false} enablePan={false} autoRotate={!still && !touched} autoRotateSpeed={1.2} onStart={() => setTouched(true)} />
        </Canvas>
      </div>
    </Fallback>
  );
}
