
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../data";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function Project({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const isVideo = project.type === "Video";

  return (
    <>
      <section className="project-detail-hero">
        <Link href="/work" className="back-link">
          ← Back to all projects
        </Link>

        <p className="section-label">
          {isVideo ? "VIDEO EDITING PROJECT" : "EXCEL DATA PROJECT"}
        </p>

        <h1>{project.title}</h1>

        <p className="project-detail-description">
          {project.text}
        </p>

        <div className="project-detail-meta">
          <span>{isVideo ? "VIDEO EDITING" : "EXCEL DATA SERVICES"}</span>
          <span>SELF-CREATED SAMPLE</span>
        </div>
      </section>

      <section className="project-showcase">
        <div
          className={`project-detail-visual ${
            isVideo ? "video-visual" : "excel-visual"
          }`}
        >
          {isVideo ? (
            <div className="detail-video-window">
              <span className="detail-play">▶</span>
              <p>VIDEO EDITING SAMPLE</p>
            </div>
          ) : (
            <div className="detail-spreadsheet">
              <div className="spreadsheet-title">
                SAMPLE EXCEL WORKSHEET
              </div>
              <div className="spreadsheet-grid">
                {["ID", "NAME", "STATUS", "101", "Sample A", "Complete",
                  "102", "Sample B", "Complete",
                  "103", "Sample C", "Pending"].map((item, index) => (
                  <span key={index}>{item}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <p className="sample-caption">
          Illustrative project preview. This is a self-created
          demonstration, not a client deliverable.
        </p>
      </section>

      <section className="project-overview">
        <div>
          <p className="section-label">PROJECT OVERVIEW</p>
          <h2>About this sample</h2>
        </div>

        <div>
          <p>{project.text}</p>
          <p>
            This sample demonstrates the type of work and
            presentation approach offered through Satyam Digital Studio.
          </p>
        </div>
      </section>

      <section className="hero home-cta">
        <p className="hero-tag">HAVE A SIMILAR REQUIREMENT?</p>
        <h2 style={{ color: "#ffffff" }}>
          Let's discuss your project.
        </h2>
        <p>
          Share your requirements and let's talk about the work.
        </p>
        <Link href="/contact" className="btn">
          Start a Conversation ↗
        </Link>
      </section>
    </>
  );
}
