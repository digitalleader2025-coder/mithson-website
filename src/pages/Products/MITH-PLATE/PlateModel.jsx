// The picture always loads first. On a fast connection the 3D plate then takes its place;
// on a slow one the picture stays, with a button for anyone who wants the 3D view anyway.
import { Suspense, lazy, useState } from 'react';
import { fastEnoughFor3D } from '../../../shared/canShow3D';
import image from './assets/mith-plate.webp';
import './PlateModel.css';

const PlateViewer = lazy(() => import('./PlateViewer'));

export default function PlateModel() {
  const [wanted, setWanted] = useState(fastEnoughFor3D);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [onReady] = useState(() => () => setReady(true));
  const show3D = wanted && !failed;

  return (
    <div className="plate-model">
      <div className="plate-model-box">
        <img src={image} alt="MITH PLATE" style={{ visibility: ready && show3D ? 'hidden' : 'visible' }} />
        {show3D && (
          <Suspense fallback={null}>
            <PlateViewer onReady={onReady} onFail={() => setFailed(true)} />
          </Suspense>
        )}
      </div>
      <p className="plate-model-note">
        {!wanted && <button type="button" onClick={() => setWanted(true)}>View in 3D</button>}
        {show3D && (ready ? 'Drag to rotate · Illustrative 3D model' : 'Loading 3D view…')}
      </p>
    </div>
  );
}
