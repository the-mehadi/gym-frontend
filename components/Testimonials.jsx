export default function Testimonials() {
  const testimonials = [
    {
      initials: "MG",
      name: "Maria G.",
      text: "I lost 11 kilos in 4 months while still eating delicious food.",
    },
    {
      initials: "CR",
      name: "Carlos R.",
      text: "I had zero energy. Now I train at home consistently.",
    },
    {
      initials: "AL",
      name: "Ana L.",
      text: "I learned to manage anxiety and organize my meals.",
    },
  ];

  return (
    <section className="section" id="testimonials">
      <div className="container">
        <div className="section-header">
          <h2>They have already achieved it</h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar">
                  {testimonial.initials}
                </div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <div className="stars">
                    ⭐⭐⭐⭐⭐
                  </div>
                </div>
              </div>
              <p className="testimonial-text">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
