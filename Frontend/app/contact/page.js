"use client";
import { useState } from "react";
import { EMAIL } from "../data";

const API = const API = process.env.NEXT_PUBLIC_API_URL || "https://satyam-portfolio-backend.onrender.com";

export default function Contact() {
  const [status, setStatus] = useState("");

  async function send(e) {
    e.preventDefault();
    const form = e.target;
    setStatus("Sending...");
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Message sent.");
    } catch {
      setStatus(`Message not sent. Please email ${EMAIL}.`);
    }
  }

  return (
    <section>
      <h1>Have a Project in Mind?</h1>
      <form onSubmit={send} className="card">
        <input name="name" placeholder="Your name" required />
        <input name="email" type="email" placeholder="Your email" required />
        <select name="service" required defaultValue="">
          <option value="" disabled>Service required</option>
          <option>Video Editing</option><option>Excel Data Services</option><option>Both</option>
        </select>
        <textarea name="details" rows="5" placeholder="Project details" required />
        <button className="btn">Send message</button>
        <p role="status">{status}</p>
      </form>
    </section>
  );
}
