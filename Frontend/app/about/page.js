export default function About() {
  return (
    <section>
      <h1>Focused on Quality. Driven by Creativity.</h1>
      <p>Hi, I’m Satyam Tomar. I edit short videos and handle Excel data work. I’m starting my freelancing journey and handle every project carefully.</p>
      <h2>How we’ll work</h2>
      <ol className="grid">
        {["Understand Requirements", "Plan the Work", "Execute with Attention to Detail", "Deliver and Revise"].map((s) => <li key={s} className="card">{s}</li>)}
      </ol>
      <h2>Why work with me</h2>
      <p>Attention to detail, clear communication, on-time delivery, focus on quality and client satisfaction.</p>
    </section>
  );
}
