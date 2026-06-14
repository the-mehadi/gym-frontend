"use client";

import { useState } from "react";

export default function EmailLeadCapture() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setFormData({ name: "", email: "" });
    setTimeout(() => setShowSuccess(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="section lead-capture-section" id="free-plan">
      <div className="container">
        <div className="lead-capture-card">
          <div className="section-header">
            <h2>Get Your Free 7-Day Kick-Start Plan</h2>
          </div>
          <form className="lead-capture-form" onSubmit={handleSubmit}>
            <div className="lead-capture-fields">
              <div className="form-group">
                <label htmlFor="lead-name">Name</label>
                <input
                  type="text"
                  id="lead-name"
                  name="name"
                  placeholder="Your name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="lead-email">Email</label>
                <input
                  type="email"
                  id="lead-email"
                  name="email"
                  placeholder="your@email.com"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-full">
              Send Me the Free Plan
            </button>
            <p className="lead-capture-privacy">Zero spam. Unsubscribe anytime.</p>
            <div className={`success-message ${showSuccess ? "active" : ""}`}>
              <span style={{ marginRight: "8px", display: "inline" }}>✔️</span>
              Check your inbox — your free plan is on the way!
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
