import Navbar from "../Navbar";
import "./style.css";

function About() {
  return (
    <>
      <Navbar />

      <div className="container">
        <h1>About Yoga</h1>

        <p>
          Yoga is an ancient practice that combines physical postures,
          breathing exercises, and meditation to improve physical,
          mental, and emotional well-being.
        </p>

        <h2>Popular Types of Yoga</h2>

        <div className="yoga-type">
          <img
            src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400"
            alt="Hatha Yoga"
            className="yoga-image"
          />
          <h3>Hatha Yoga</h3>
          <p>
            A beginner-friendly yoga style that focuses on basic postures
            and breathing techniques.
          </p>
        </div>

        <div className="yoga-type">
          <img
            src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400"
            alt="Vinyasa Yoga"
            className="yoga-image"
          />
          <h3>Vinyasa Yoga</h3>
          <p>
            A dynamic yoga style where movements flow smoothly with breath.
          </p>
        </div>

        <div className="yoga-type">
          <img
            src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400"
            alt="Ashtanga Yoga"
            className="yoga-image"
          />
          <h3>Ashtanga Yoga</h3>
          <p>
            A structured and physically demanding form of yoga that builds
            strength and flexibility.
          </p>
        </div>

        <div className="yoga-type">
          <img
            src="https://images.unsplash.com/photo-1510894347713-fc3ed6fdf539?w=400"
            alt="Meditation Yoga"
            className="yoga-image"
          />
          <h3>Meditation & Yin Yoga</h3>
          <p>
            Focuses on relaxation, mindfulness, stress reduction, and inner
            peace.
          </p>
        </div>
      </div>
    </>
  );
}

export default About;