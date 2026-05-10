import Link from "next/link";

export default function Pricing() {
  const plans = [
    {
      name: "STARTER",
      price: "$1,500",
      features: [
        "Professional website (5-8 pages)",
        "Mobile-friendly design",
        "Contact form",
        "Basic SEO",
        "Delivery in 7 days",
      ],
      featured: false,
    },
    {
      name: "PRO",
      price: "$3,000",
      features: [
        "All in Starter +",
        "Online booking system",
        "Stripe payment integration",
        "Automated emails",
        "Testimonials section",
        "Delivery in 10 days",
      ],
      featured: true,
    },
    {
      name: "PREMIUM",
      price: "$5,000",
      features: [
        "All in Pro +",
        "Selling digital products",
        "Blog with Advanced SEO",
        "Customer management dashboard",
        "Email marketing integration",
        "Delivery in 15-18 days",
      ],
      featured: false,
    },
  ];

  return (
    <section className="pricing-section" id="pricing">
      <div className="container">
        <div className="section-header">
          <h2>Choose your Plan</h2>
        </div>
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.featured ? "featured" : ""}`}>
              {plan.featured && (
                <div className="popular-badge">MOST POPULAR</div>
              )}
              <h3 className="pricing-name">{plan.name}</h3>
              <div className="pricing-price">{plan.price}</div>
              <ul className="pricing-features">
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    ✔️ {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="#contact"
                className={`btn btn-full ${plan.featured ? "btn-primary" : "btn-outline"
                  }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
