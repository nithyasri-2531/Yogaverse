import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import "./style.css";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Yogaverse</h1>

        <img
          src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400"
          alt="Yoga"
          className="home-image"
        />

        <h2>Find Balance. Build Strength. Live Mindfully.</h2>

        <p>
          Welcome to Yogaverse, your destination for learning yoga,
          improving health, and achieving inner peace.
        </p>

        <button onClick={() => navigate("/about")}>
          Start Your Yoga Journey
        </button>
      </div>
    </>
  );
}

export default Home;