import Link from "next/link";

export default function Cards({ items }) {
  return (
    <div className="grid">
      {items.map((p) => (
        <Link key={p.slug} href={`/work/${p.slug}`} className="card">
          <div className="thumb">{p.type === "Video" ? "▶" : "XLSX"}</div>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </Link>
      ))}
    </div>
  );
}
