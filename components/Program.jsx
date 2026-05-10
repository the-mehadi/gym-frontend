import Link from "next/link";

export default function Program() {
  const features = [
    { icon: "🍽️", title: "Personalized meal plan" },
    { icon: "🏠", title: "Home exercise routines" },
    { icon: "🧠", title: "Cortisol and stress management" },
    { icon: "👥", title: "24/7 supportive community" },
  ];

  return (
    <section className="section" id="programs">
      <div className="container">
        <div className="section-header">
          <h2>The 90 Days Challenge</h2>
          <p>A complete program to transform your body and habits</p>
        </div>
        <div className="program-cards">
          {features.map((feature, index) => (
            <div key={index} className="program-card">
              <div className="program-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
            </div>
          ))}
        </div>
        <div className="program-cta">
          <Link
            href="#contact"
            className="btn btn-primary"
            style={{ maxWidth: 350, width: "100%" }}
          >
            I want to join the Challenge
          </Link>
        </div>
      </div>
    </section>
  );
}
