"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setShowSuccess(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header">
          <h2>Ready to get started?</h2>
          <p>Contact me and we will talk about your project</p>
        </div>
        <div className="contact-buttons">
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn whatsapp"
          >
            <span style={{ fontSize: "24px" }}>💬</span>
            WhatsApp
          </a>
          <a
            href="mailto:contact@elitefitpro.com"
            className="contact-btn email"
          >
            <span style={{ fontSize: "24px" }}>✉️</span>
            Email
          </a>
        </div>
        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your@email.com"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell me about your goals..."
                required
                value={formData.message}
                onChange={handleChange}
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full">
              Send Message
            </button>
            <div className={`success-message ${showSuccess ? "active" : ""}`}>
              <span style={{ marginRight: "8px", display: "inline" }}>✔️</span>
              Message sent successfully! I will get back to you soon.
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
