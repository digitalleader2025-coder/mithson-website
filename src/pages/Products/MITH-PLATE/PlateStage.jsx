// Screen 1 picture of MITH PLATE: a still image. The 3D view is parked in future-products/mith-plate-3d-view.
import image from './assets/mith-plate.webp';
import './PlateModel.css';
import './PlateStage.css';

export default function PlateStage({ bg }) {
  return (
    <div className="mp-photo">
      <div className="mp-stage">
        {bg}
        <img src={image} alt="MITH PLATE polymer valve plates, one black and one cream" />
      </div>
    </div>
  );
}
