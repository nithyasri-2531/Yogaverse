import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Yogaverse</h2>

      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/benefits">Benefits</Link>
      <Link to="/bmi">BMI Calculator</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}

export default Navbar;