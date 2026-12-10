import { services } from "../data";

export default function Services() {
  return (
    <section>
      <h1>Services</h1>
      <div className="grid two">
        {services.map(([name, list]) => (
          <article key={name} className="card">
            <h2>{name}</h2>
            <ul>{list.map((s) => <li key={s}>{s}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
