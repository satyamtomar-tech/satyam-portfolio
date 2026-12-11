
import Cards from "../Cards";
import { projects } from "../data";

export default function Work() {
  const videoProjects = projects.filter((p) => p.type === "Video");
  const excelProjects = projects.filter((p) => p.type === "Excel");

  return (
    <>
      <section className="work-hero">
        <p className="section-label">MY PORTFOLIO</p>
        <h1>
          Selected work.
          <br />
          <span>Practical solutions.</span>
        </h1>
        <p>
          Explore sample projects that demonstrate my approach
          to video editing and Excel data services.
        </p>
        <p className="work-disclaimer">
          These are self-created demonstration projects, not client work.
        </p>
      </section>

      <section className="work-category">
        <div className="section-heading">
          <div>
            <p className="section-label">01 — VIDEO EDITING</p>
            <h2>Video Projects</h2>
            <p>Editing samples for digital content and promotion.</p>
          </div>
        </div>

        <Cards items={videoProjects} />
      </section>

      <section className="work-category">
        <div className="section-heading">
          <div>
            <p className="section-label">02 — EXCEL DATA SERVICES</p>
            <h2>Excel Projects</h2>
            <p>Examples of organized data and spreadsheet work.</p>
          </div>
        </div>

        <Cards items={excelProjects} />
      </section>

      <section className="hero home-cta">
        <p className="hero-tag">HAVE A SIMILAR PROJECT?</p>
        <h2 style={{ color: "#ffffff" }}>
          Let's discuss your requirements.
        </h2>
        <p>
          Tell me what you need and let's explore how I can help.
        </p>
        <a href="/contact" className="btn">
          Discuss Your Project ↗
        </a>
      </section>
    </>
  );
}
