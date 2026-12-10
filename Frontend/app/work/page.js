import Cards from "../Cards";
import { projects } from "../data";

export default function Work() {
  return (
    <section>
      <h1>Work</h1>
      <p>These are self-created samples, not client work.</p>
      {["Video", "Excel"].map((t) => (
        <div key={t}>
          <h2>{t}</h2>
          <Cards items={projects.filter((p) => p.type === t)} />
        </div>
      ))}
    </section>
  );
}
