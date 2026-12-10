// The rings behind the last section of the home page. Loaded only when the visitor gets near them.
import SceneWrapper from '../../shared/3d/SceneWrapper';
import ParticleField from '../../shared/3d/ParticleField';
import FloatingRing from '../../shared/3d/FloatingRing';

export default function CtaRings() {
  return (
    <SceneWrapper camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.2]} style={{ height: '100%' }}>
      <ambientLight intensity={0.5} />
      <FloatingRing position={[-2, 0, 0]} scale={1.5} color="#42A4FF" speed={0.5} />
      <FloatingRing position={[2, 0, 0]} scale={1.5} color="#0336A3" speed={0.4} tubeRadius={0.05} />
      <ParticleField count={200} spread={10} size={0.02} color="#42A4FF" />
    </SceneWrapper>
  );
}
