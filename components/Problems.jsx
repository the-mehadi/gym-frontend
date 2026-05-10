export default function Problems() {
  const problems = [
    { icon: "😤", text: "I don't lose weight even though I diet" },
    { icon: "😰", text: "I feel anxious and stressed all the time" },
    { icon: "😴", text: "I wake up tired every day" },
    { icon: "🏋️", text: "I have belly fat that won't go away" },
    { icon: "😞", text: "I've tried everything and nothing works" },
    { icon: "🍽️", text: "I don't know what to eat without suffering" },
  ];

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header">
          <h2>Do you identify with this?</h2>
        </div>
        <div className="cards-grid">
          {problems.map((problem, index) => (
            <div key={index} className="card">
              <div className="card-icon">{problem.icon}</div>
              <h3>{problem.text}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
