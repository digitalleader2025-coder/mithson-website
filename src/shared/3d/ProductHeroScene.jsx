// The 3D product view, in its own file so pages download the 3D engine only when they show it.
import SceneWrapper from './SceneWrapper';
import EnvironmentLight from './EnvironmentLight';
import ProductViewer from './ProductViewer';

export default function ProductHeroScene(viewer) {
  return (
    <SceneWrapper style={{ height: '100%' }} camera={{ position: [0, 0, 4], fov: 45 }} dpr={[1, 1.5]}>
      <EnvironmentLight shadowOpacity={0.15} />
      <ProductViewer {...viewer} />
    </SceneWrapper>
  );
}
