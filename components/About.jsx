export default function About() {
  return (
    <section className="about-section">
      <div className="container">
        <div className="about-content">
          <div className="about-image">
            <div className="placeholder-img">
              <span className="placeholder-icon">👨‍🏫</span>
              <span>Trainer Photo</span>
            </div>
          </div>
          <div className="about-text">
            <h2>Who is [Trainer Name]?</h2>
            <p>
              [Trainer Name] helps people transform their body and life with
              a sustainable, science-backed approach combining smart
              training, nutrition, and daily habits.
            </p>
            <div className="badges">
              <div className="badge">22M+ Followers</div>
              <div className="badge">50,000 People Transformed</div>
              <div className="badge">10 Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
