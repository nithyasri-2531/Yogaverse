import Navbar from "../Navbar";
import "./style.css";

function YogaPoses() {
  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Popular Yoga Poses</h1>

        <h3>1. Mountain Pose (Tadasana)</h3>
        <p>
          Improves posture, balance, and body awareness.
        </p>

        <h3>2. Tree Pose (Vrikshasana)</h3>
        <p>
          Enhances balance, concentration, and stability.
        </p>

        <h3>3. Downward Dog (Adho Mukha Svanasana)</h3>
        <p>
          Strengthens muscles and stretches the entire body.
        </p>

        <h3>4. Cobra Pose (Bhujangasana)</h3>
        <p>
          Strengthens the spine and improves flexibility.
        </p>

        <h3>5. Child's Pose (Balasana)</h3>
        <p>
          Relaxes the body and reduces stress.
        </p>
      </div>
    </>
  );
}

export default YogaPoses;