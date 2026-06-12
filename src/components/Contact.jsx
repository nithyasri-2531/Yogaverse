import Navbar from "../Navbar";
import "./style.css";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Contact Us</h1>

        <p>Email: yogaverse@gmail.com</p>

        <p>Phone: +91 9876543210</p>

        <p>Location: Hyderabad, India</p>
      </div>
    </>
  );
}

export default Contact;