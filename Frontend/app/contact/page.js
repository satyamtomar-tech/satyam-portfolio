
"use client";

import { useState } from "react";
import { EMAIL } from "../data";

const API =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://satyam-portfolio-backend.onrender.com";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function send(e) {
    e.preventDefault();

    const form = e.target;
    setSending(true);
    setStatus("Sending your message...");

    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });

      if (!res.ok) throw new Error("Submission failed");

      form.reset();
      setStatus("Thank you! Your message has been sent successfully.");
    } catch {
      setStatus(`Message not sent. Please email ${EMAIL}.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <section className="contact-hero">
        <p className="section-label">GET IN TOUCH</p>
        <h1>
          Let's talk about
          <br />
          <span>your next project.</span>
        </h1>
        <p>
          Have a video editing or Excel data project in mind?
          Share your requirements and let's discuss how I can help.
        </p>
      </section>

      <section className="contact-layout">
        <div className="contact-info">
          <p className="section-label">START A CONVERSATION</p>
          <h2>Tell me what you need.</h2>
          <p>
            Share a few details about your project. I'll review
            your requirements and get back to you.
          </p>

          <div className="contact-note">
            <span>01</span>
            <div>
              <h3>Share your requirements</h3>
              <p>Explain your project and the service you need.</p>
            </div>
          </div>

          <div className="contact-note">
            <span>02</span>
            <div>
              <h3>Discuss the next steps</h3>
              <p>We'll discuss the work and project expectations.</p>
            </div>
          </div>
        </div>

        <form onSubmit={send} className="card contact-form">
          <h2>Send an enquiry</h2>
          <p>Fill in the details below.</p>

          <label htmlFor="name">Your Name</label>
          <input
            id="name"
            name="name"
            placeholder="Enter your name"
            required
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            required
          />

          <label htmlFor="service">Service Required</label>
          <select name="service" id="service" required defaultValue="">
            <option value="" disabled>Select a service</option>
            <option>Video Editing</option>
            <option>Excel Data Services</option>
            <option>Both</option>
          </select>

          <label htmlFor="details">Project Details</label>
          <textarea
            id="details"
            name="details"
            rows="5"
            placeholder="Tell me about your project..."
            required
          />

          <button className="btn contact-submit" disabled={sending}>
            {sending ? "Sending..." : "Send Message ↗"}
          </button>

          <p className="contact-status" role="status" aria-live="polite">
            {status}
          </p>
        </form>
      </section>
    </>
  );
}
