import Navbar from "../Navbar";
import "./style.css";

function Benefits() {
  const benefits = [
    {
      title: "Improves Flexibility",
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=300&fit=crop",
      description:
        "Yoga stretches muscles and joints, helping your body become more flexible and agile."
    },
    {
      title: "Reduces Stress",
      image:
        "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&h=300&fit=crop",
      description:
        "Breathing exercises and meditation calm the mind and reduce daily stress."
    },
    {
      title: "Better Sleep",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500&h=300&fit=crop",
      description:
        "Regular yoga practice helps relax the body and improves sleep quality."
    },
    {
      title: "Boosts Immunity",
      image:
        "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=500&h=300&fit=crop",
      description:
        "Yoga improves circulation and supports a stronger immune system."
    },
    {
      title: "Enhances Focus",
      image:
        "https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=500&h=300&fit=crop",
      description:
        "Mindfulness and concentration practices sharpen focus and memory."
    },
    {
      title: "Increases Energy",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&h=300&fit=crop",
      description:
        "Yoga boosts energy levels and helps you feel refreshed throughout the day."
    }
  ];

  return (
    <>
      <Navbar />

      <div className="benefits-container">
        <h1>Benefits of Yoga</h1>

        <p className="intro-text">
          Yoga is a powerful practice that improves both physical and mental
          well-being. Here are some of the major benefits of practicing yoga
          regularly.
        </p>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div className="benefit-card" key={index}>
              <img
                src={benefit.image}
                alt={benefit.title}
                className="benefit-img"
              />

              <div className="card-content">
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Benefits;