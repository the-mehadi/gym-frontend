import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              22M+ Community · Enrolment Open Now
            </div>
            <h1>
              Transform Your <span>Body</span> in 90 Days
            </h1>
            <p>
              The proven method that has already transformed thousands of
              people
            </p>
            <div className="hero-buttons">
              <Link href="#contact" className="btn btn-primary">
                Join the 90-Day Challenge
              </Link>
              <Link href="#about" className="btn btn-outline">
                See How It Works
              </Link>
            </div>
            <div className="social-proof">
              <span>
                <strong>22M+</strong> Followers
              </span>
              <span>
                <strong>90K+</strong> Lives Changed
              </span>
              <span>
                <strong>10 Yrs</strong> Experience
              </span>
            </div>
          </div>
          <div className="hero-image">
            <div className="placeholder-img">
              <span className="placeholder-icon">💪</span>
              <span>Trainer Placeholder</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
