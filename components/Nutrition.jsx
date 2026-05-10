export default function Nutrition() {
  const items = [
    {
      title: "🍖 Large portion: Protein",
      text: "meat, egg, chicken, fish",
    },
    {
      title: "🍚 Plate Room: Carbohydrates",
      text: "rice, potato, bread",
    },
    {
      title: "🥗 Rest of plate: Vegetables",
      text: "Vegetables and healthy fats (avocado)",
    },
  ];

  return (
    <section className="nutrition-section" id="nutrition">
      <div className="container">
        <div className="section-header">
          <h2>The Dish Method</h2>
          <p>We do not eliminate food, we learn how to serve correctly</p>
        </div>
        <div className="nutrition-content">
          <div className="pie-chart-container">
            <div className="pie-chart"></div>
          </div>
          <div className="nutrition-list">
            {items.map((item, index) => (
              <div key={index} className="nutrition-item">
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
