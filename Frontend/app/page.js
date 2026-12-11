
import Link from "next/link";
import Cards from "./Cards";
import { projects } from "./data";

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <p className="hero-tag">CREATIVE SERVICES • PROFESSIONAL EXECUTION</p>

        <h1>
          Creative Solutions.
          <br />
          <span style={{ color: "#c8ed69" }}>
            Work That Matters.
          </span>
        </h1>

        <p className="hero-description">
          Helping businesses and creators with professional video editing
          and organized Excel data solutions. Focused on quality, accuracy
          and reliable delivery.
        </p>

        <div className="hero-actions">
          <Link href="/work" className="btn">
            Explore My Work ↗
          </Link>

          <Link href="/contact" className="btn ghost">
            Let's Discuss Your Project
          </Link>
        </div>

        <div className="hero-bottom">
          <span>VIDEO EDITING</span>
          <span>EXCEL DATA SERVICES</span>
          <span>QUALITY-FOCUSED WORK</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="home-intro">
        <p className="section-label">WHAT I DO</p>
        <h2>Practical digital services for your business.</h2>
        <p>
          I'm Satyam Tomar. I provide video editing and Excel data services
          with attention to detail, clear communication and a commitment
          to delivering quality work.
        </p>
      </section>

      {/* SERVICES */}
      <section>
        <div className="section-heading">
          <div>
            <p className="section-label">MY SERVICES</p>
            <h2>How I can help you</h2>
          </div>

          <Link href="/service" className="text-link">
            View all services ↗
          </Link>
        </div>

        <div className="grid two">
          <article className="card service-preview">
            <div className="service-icon">▶</div>
            <h3>Video Editing</h3>
            <p>
              Engaging video content for creators and businesses,
              designed for clear communication and better presentation.
            </p>
            <Link href="/service" className="text-link">
              Explore service ↗
            </Link>
          </article>

          <article className="card service-preview">
            <div className="service-icon">▦</div>
            <h3>Excel Data Services</h3>
            <p>
              Organized spreadsheets, accurate data entry, data cleaning
              and structured reports for easier business management.
            </p>
            <Link href="/service" className="text-link">
              Explore service ↗
            </Link>
          </article>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section>
        <div className="section-heading">
          <div>
            <p className="section-label">SELECTED PROJECTS</p>
            <h2>Explore my work</h2>
            <p>
              A collection of self-created samples demonstrating
              my skills and approach.
            </p>
          </div>

          <Link href="/work" className="text-link">
            View all projects ↗
          </Link>
        </div>

        <Cards items={projects.slice(0, 4)} />
      </section>

      {/* WORK PROCESS */}
      <section className="home-process">
        <p className="section-label">MY APPROACH</p>
        <h2>Simple process. Clear communication.</h2>

        <div className="grid">
          {[
            ["01", "Understand", "Understand your requirements and goals."],
            ["02", "Plan", "Create a clear plan for the work."],
            ["03", "Execute", "Focus on quality and attention to detail."],
            ["04", "Deliver", "Deliver the work and address feedback."],
          ].map(([number, title, description]) => (
            <article className="card" key={number}>
              <span className="process-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="hero home-cta">
        <p className="hero-tag">HAVE A PROJECT IN MIND?</p>
        <h2 style={{ color: "#ffffff" }}>
          Let's create something valuable together.
        </h2>
        <p>
          Tell me about your requirements and let's discuss
          how I can help.
        </p>
        <Link href="/contact" className="btn">
          Start a Conversation ↗
        </Link>
      </section>
    </>
  );
}
