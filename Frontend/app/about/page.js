
import Link from "next/link";

const strengths = [
  {
    number: "01",
    title: "Attention to Detail",
    description:
      "Every project receives careful attention to accuracy, presentation and quality.",
  },
  {
    number: "02",
    title: "Clear Communication",
    description:
      "Understanding requirements and keeping communication straightforward throughout the project.",
  },
  {
    number: "03",
    title: "Reliable Delivery",
    description:
      "Working with a clear process and focusing on agreed timelines and deliverables.",
  },
];

const process = [
  "Understand your requirements",
  "Plan the project and deliverables",
  "Execute with attention to detail",
  "Deliver and address feedback",
];

export default function About() {
  return (
    <>
      <section className="about-hero">
        <p className="section-label">ABOUT ME</p>
        <h1>
          Focused on quality.
          <br />
          <span>Driven by creativity.</span>
        </h1>
        <p className="about-lead">
          I'm Satyam Tomar, a freelance service provider focused on
          video editing and Excel data services. My goal is to help
          individuals and businesses present their content and data
          more effectively.
        </p>
        <Link href="/contact" className="btn">
          Let's Work Together ↗
        </Link>
      </section>

      <section className="about-intro">
        <div>
          <p className="section-label">MY APPROACH</p>
          <h2>Good work starts with understanding the details.</h2>
        </div>
        <div>
          <p>
            I believe professional work is not only about completing
            a task. It is also about understanding the objective,
            maintaining clear communication and delivering work
            that meets the agreed requirements.
          </p>
          <p>
            Whether it's editing a video or organizing spreadsheet
            data, I focus on accuracy, consistency and presentation.
          </p>
        </div>
      </section>

      <section>
        <p className="section-label">WHY WORK WITH ME</p>
        <h2>A thoughtful approach to every project.</h2>

        <div className="grid">
          {strengths.map((item) => (
            <article className="card about-card" key={item.number}>
              <span className="process-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-process">
        <p className="section-label">HOW WE'LL WORK</p>
        <h2>A simple and transparent process.</h2>

        <div className="grid two">
          {process.map((item, index) => (
            <article className="card process-card" key={item}>
              <span className="process-number">
                0{index + 1}
              </span>
              <h3>{item}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="hero home-cta">
        <p className="hero-tag">LET'S CONNECT</p>
        <h2 style={{ color: "#ffffff" }}>
          Have a project in mind?
        </h2>
        <p>
          Share your requirements and let's discuss the next steps.
        </p>
        <Link href="/contact" className="btn">
          Contact Me ↗
        </Link>
      </section>
    </>
  );
}
