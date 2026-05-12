import video from "../assets/video.mp4";
import '../css/introhero.css'
function Intropage() {
  return (
    <div className="video-container">
      <video
        src={video}
        autoPlay
        loop
        muted
        playsInline
        className="video"
      />
      <div className="overlay">
        <h1>Mi Tienda</h1>
      </div>
    </div>
  );
}

export default Intropage;